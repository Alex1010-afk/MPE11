/**
 * API Proxy - Forwards requests from the frontend to the Python backend.
 *
 * Set the BACKEND_URL environment variable to point to your Python backend.
 * Example: BACKEND_URL=http://localhost:8000 (local dev)
 *          BACKEND_URL=https://your-backend.railway.app (production)
 *
 * Usage from frontend:
 *   fetch('/.netlify/functions/api-proxy/tools/spc/analyze', { method: 'POST', body: formData })
 *
 * This function strips the /.netlify/functions/api-proxy prefix and forwards
 * the rest of the path to BACKEND_URL/api/...
 */

import type { Context } from '@netlify/functions'

export default async (request: Request, context: Context) => {
  const backendUrl = process.env.BACKEND_URL || 'http://localhost:8000'

  // Extract the path after the function name
  const url = new URL(request.url)
  const proxyPath = url.pathname.replace('/.netlify/functions/api-proxy', '')
  const targetUrl = `${backendUrl}/api${proxyPath}${url.search}`

  try {
    const headers = new Headers(request.headers)
    headers.delete('host')

    const response = await fetch(targetUrl, {
      method: request.method,
      headers,
      body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined,
      // @ts-expect-error duplex needed for streaming body
      duplex: 'half',
    })

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    })
  } catch (error) {
    return Response.json(
      {
        error: 'Backend unavailable',
        message: `Could not connect to backend at ${backendUrl}. Make sure the Python backend is running.`,
      },
      { status: 502 }
    )
  }
}

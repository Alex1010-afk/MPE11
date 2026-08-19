import { Link, createFileRoute } from '@tanstack/react-router'
import { getToolById } from '@/data/tools'

export const Route = createFileRoute('/$toolId')({
  component: ToolDetail,
  loader: ({ params }) => {
    const tool = getToolById(params.toolId)
    if (!tool) throw new Error('Tool not found')
    return tool
  },
})

function ToolDetail() {
  const tool = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <Link to="/" className="text-blue-600 text-sm font-medium hover:underline">
            ← Back to App Store
          </Link>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-6 py-10">
        {/* Tool header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center text-5xl flex-shrink-0">
              {tool.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">{tool.name}</h1>
              <p className="text-gray-500 text-sm mb-3">{tool.shortDescription}</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {tool.category}
                </span>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  v{tool.version}
                </span>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  by {tool.author}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">About</h2>
          <p className="text-gray-600 leading-relaxed">{tool.description}</p>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {tool.type === 'embed' && tool.embedUrl ? (
            <>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Open This Tool</h2>
              <Link
                to="/embed/$toolId"
                params={{ toolId: tool.id }}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
              >
                🚀 Launch Tool
              </Link>
            </>
          ) : tool.type === 'link' && tool.downloadUrl ? (
            <>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Get This Tool</h2>
              <a
                href={tool.downloadUrl}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
              >
                ⬇ Download
              </a>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">🚧</div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Tool Under Development</h2>
              <p className="text-gray-500 text-sm max-w-md mx-auto">
                This tool is currently being developed. Stay tuned for updates or contact the MPE Team for early access.
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="text-center py-10 text-xs text-gray-400 border-t border-gray-100 mt-4">
        © {new Date().getFullYear()} MPE Team · Built by Alex Li
      </footer>
    </div>
  )
}

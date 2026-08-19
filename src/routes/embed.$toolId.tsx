import { Link, createFileRoute } from '@tanstack/react-router'
import { getToolById } from '@/data/tools'

export const Route = createFileRoute('/embed/$toolId')({
  component: EmbedSandbox,
  loader: ({ params }) => {
    const tool = getToolById(params.toolId)
    if (!tool) throw new Error('Tool not found')
    if (!tool.embedUrl) throw new Error('Tool has no embed URL')
    return tool
  },
})

function EmbedSandbox() {
  const tool = Route.useLoaderData()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-4 shrink-0">
        <Link to="/" className="text-blue-600 text-sm font-medium hover:underline">
          ← Back to App Store
        </Link>
        <span className="text-gray-300">|</span>
        <span className="text-sm font-semibold text-gray-700">{tool.name}</span>
      </div>
      <iframe
        src={tool.embedUrl}
        title={tool.name}
        className="flex-1 w-full border-none"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
        style={{ minHeight: 'calc(100vh - 52px)' }}
      />
    </div>
  )
}

import { Link, createFileRoute } from '@tanstack/react-router'
import tools, { isToolAvailable } from '@/data/tools'

export const Route = createFileRoute('/')({
  component: AppStoreHome,
})

function AppStoreHome() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <span className="text-lg font-bold text-gray-900">MPE App Store</span>
        <span className="text-sm text-gray-500">
          Author:{' '}
          <a href="#" className="text-blue-600 hover:underline">
            Alex Li
          </a>
        </span>
      </nav>

      {/* Blue accent line */}
      <div className="h-1 bg-blue-600" />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 max-w-3xl mx-auto leading-tight tracking-tight">
          AI-Powered Smart Manufacturing, a New Era of Team Tools
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          This is the AI plugin library for our MPE team - bringing together core
          capabilities like data analysis and image processing to make every small tool
          a productivity booster.
        </p>
      </section>

      {/* Tools Grid */}
      <main className="max-w-5xl mx-auto px-6 py-16 flex-1 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => {
            const available = isToolAvailable(tool)
            // Route embed tools to /embed/{id}, others to /{id}
            const linkTo = tool.type === 'embed' ? '/embed/$toolId' : '/$toolId'

            return (
              <Link
                key={tool.id}
                to={linkTo}
                params={{ toolId: tool.id }}
                className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-200 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-4xl mb-5 group-hover:scale-105 transition-transform duration-200">
                  {tool.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">
                  {index + 1}. {tool.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {tool.description}
                </p>
                <span
                  className={
                    available
                      ? 'mt-auto inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors duration-200'
                      : 'mt-auto inline-block bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-2.5 rounded-full text-sm border border-gray-300 transition-colors duration-200'
                  }
                >
                  {available ? 'Open Tool' : 'Coming Soon'}
                </span>
              </Link>
            )
          })}

          {/* Add New Tool placeholder */}
          <div className="bg-white rounded-2xl p-8 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 flex items-center justify-center text-gray-300 text-4xl mb-4">
              +
            </div>
            <p className="text-sm text-gray-400 font-medium">Add New Tool</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-10 text-sm text-gray-400 border-t border-gray-200">
        © {new Date().getFullYear()} MPE Team. AI-driven collaborative platform for smart manufacturing.
      </footer>
    </div>
  )
}

/**
 * MPE App Store - Tool Registry
 *
 * This is the central registry for all tools in the platform.
 * To add a new tool, simply add an entry to the `tools` array below.
 *
 * Tool types:
 *   - "embed"   : HTML tools loaded in an iframe sandbox (put HTML in public/tools/)
 *   - "native"  : React pages that call the Python backend API
 *   - "link"    : External links / downloadable tools
 *   - "coming-soon" : Placeholder for tools under development
 */

export type ToolType = 'embed' | 'native' | 'link' | 'coming-soon'

export interface Tool {
  id: string
  name: string
  shortDescription: string
  description: string
  icon: string
  category: string
  version: string
  author: string
  type: ToolType
  /** For "embed" tools - path to the HTML file in public/tools/ */
  embedUrl?: string
  /** For "native" tools - the backend API endpoint */
  apiEndpoint?: string
  /** For "link" tools - external URL or download link */
  downloadUrl?: string
}

const tools: Tool[] = [
  {
    id: 'fc-profile-plot',
    name: 'D110 FC profile plot',
    shortDescription: 'Automatic analysis and visualization of force-displacement curves.',
    description:
      'Specialized for automatic analysis and visualization of force-displacement curves, with one-click report export.',
    icon: '📈',
    category: 'Data Visualization',
    version: '1.2.0',
    author: 'Alex Li',
    type: 'embed',
    embedUrl: '/tools/fc-profile-plot.html',
  },
  {
    id: 'spc-auto-plot',
    name: 'SPC Auto Plot',
    shortDescription: 'Automated generation of statistical process control charts.',
    description:
      'Automated generation of statistical process control charts, with AI-powered identification of anomalies and trends.',
    icon: '📊',
    category: 'Quality Control',
    version: '2.0.1',
    author: 'Alex Li',
    type: 'embed',
    embedUrl: '/tools/spc-auto-plot.html',
  },
  {
    id: 'multi-layer-profile',
    name: 'Multi Layer Profile Comprehensive Analysis',
    shortDescription: 'Comprehensive multi-layer profile analysis with advanced diagnostics.',
    description:
      'Comprehensive analysis tool for multi-layer profile data, integrating cross-layer comparison, deviation mapping, and advanced diagnostics.',
    icon: '🔬',
    category: 'Advanced Analysis',
    version: '0.1.0',
    author: 'Alex Li',
    type: 'coming-soon',
  },
]

/** Get all tools */
export function getAllTools(): Tool[] {
  return tools
}

/** Get a tool by ID */
export function getToolById(id: string): Tool | undefined {
  return tools.find((t) => t.id === id)
}

/** Get tools by type */
export function getToolsByType(type: ToolType): Tool[] {
  return tools.filter((t) => t.type === type)
}

/** Check if a tool is available (not coming-soon) */
export function isToolAvailable(tool: Tool): boolean {
  return tool.type !== 'coming-soon'
}

export default tools

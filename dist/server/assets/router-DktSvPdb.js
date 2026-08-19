import { createRootRoute, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsxs, jsx } from "react/jsx-runtime";
const Route$3 = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8"
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      },
      {
        title: "MPE App Store"
      }
    ]
  }),
  shellComponent: RootDocument
});
function RootDocument({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
const tools = [
  {
    id: "fc-profile-plot",
    name: "D110 FC profile plot",
    shortDescription: "Automatic analysis and visualization of force-displacement curves.",
    description: "Specialized for automatic analysis and visualization of force-displacement curves, with one-click report export.",
    icon: "📈",
    category: "Data Visualization",
    version: "1.2.0",
    author: "Alex Li",
    type: "embed",
    embedUrl: "/tools/fc-profile-plot.html"
  },
  {
    id: "spc-auto-plot",
    name: "SPC Auto Plot",
    shortDescription: "Automated generation of statistical process control charts.",
    description: "Automated generation of statistical process control charts, with AI-powered identification of anomalies and trends.",
    icon: "📊",
    category: "Quality Control",
    version: "2.0.1",
    author: "Alex Li",
    type: "embed",
    embedUrl: "/tools/spc-auto-plot.html"
  },
  {
    id: "multi-layer-profile",
    name: "Multi Layer Profile Comprehensive Analysis",
    shortDescription: "Comprehensive multi-layer profile analysis with advanced diagnostics.",
    description: "Comprehensive analysis tool for multi-layer profile data, integrating cross-layer comparison, deviation mapping, and advanced diagnostics.",
    icon: "🔬",
    category: "Advanced Analysis",
    version: "0.1.0",
    author: "Alex Li",
    type: "coming-soon"
  }
];
function getToolById(id) {
  return tools.find((t) => t.id === id);
}
function isToolAvailable(tool) {
  return tool.type !== "coming-soon";
}
const $$splitComponentImporter$2 = () => import("./_toolId-NYgqQ8Yw.js");
const Route$2 = createFileRoute("/$toolId")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  loader: ({
    params
  }) => {
    const tool = getToolById(params.toolId);
    if (!tool) throw new Error("Tool not found");
    return tool;
  }
});
const $$splitComponentImporter$1 = () => import("./index-BTVJ4kf_.js");
const Route$1 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./embed._toolId-BDqDp3Y3.js");
const Route = createFileRoute("/embed/$toolId")({
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  loader: ({
    params
  }) => {
    const tool = getToolById(params.toolId);
    if (!tool) throw new Error("Tool not found");
    if (!tool.embedUrl) throw new Error("Tool has no embed URL");
    return tool;
  }
});
const ToolIdRoute = Route$2.update({
  id: "/$toolId",
  path: "/$toolId",
  getParentRoute: () => Route$3
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$3
});
const EmbedToolIdRoute = Route.update({
  id: "/embed/$toolId",
  path: "/embed/$toolId",
  getParentRoute: () => Route$3
});
const rootRouteChildren = {
  IndexRoute,
  ToolIdRoute,
  EmbedToolIdRoute
};
const routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const router2 = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$2 as R,
  Route as a,
  isToolAvailable as i,
  router as r,
  tools as t
};

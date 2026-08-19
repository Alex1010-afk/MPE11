import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { R as Route } from "./router-DktSvPdb.js";
function ToolDetail() {
  const tool = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-gray-50", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-white border-b border-gray-100 px-6 py-4", children: /* @__PURE__ */ jsx("div", { className: "max-w-3xl mx-auto", children: /* @__PURE__ */ jsx(Link, { to: "/", className: "text-blue-600 text-sm font-medium hover:underline", children: "← Back to App Store" }) }) }),
    /* @__PURE__ */ jsxs("main", { className: "max-w-3xl mx-auto px-6 py-10", children: [
      /* @__PURE__ */ jsx("div", { className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-6", children: [
        /* @__PURE__ */ jsx("div", { className: "w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center text-5xl flex-shrink-0", children: tool.icon }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-gray-900 mb-1", children: tool.name }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-500 text-sm mb-3", children: tool.shortDescription }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full", children: tool.category }),
            /* @__PURE__ */ jsxs("span", { className: "text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full", children: [
              "v",
              tool.version
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full", children: [
              "by ",
              tool.author
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold text-gray-900 mb-3", children: "About" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed", children: tool.description })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-8", children: tool.type === "embed" && tool.embedUrl ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold text-gray-900 mb-4", children: "Open This Tool" }),
        /* @__PURE__ */ jsx(Link, { to: "/embed/$toolId", params: {
          toolId: tool.id
        }, className: "inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200", children: "🚀 Launch Tool" })
      ] }) : tool.type === "link" && tool.downloadUrl ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold text-gray-900 mb-4", children: "Get This Tool" }),
        /* @__PURE__ */ jsx("a", { href: tool.downloadUrl, className: "inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200", children: "⬇ Download" })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "text-center py-8", children: [
        /* @__PURE__ */ jsx("div", { className: "text-5xl mb-4", children: "🚧" }),
        /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold text-gray-900 mb-2", children: "Tool Under Development" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-500 text-sm max-w-md mx-auto", children: "This tool is currently being developed. Stay tuned for updates or contact the MPE Team for early access." })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "text-center py-10 text-xs text-gray-400 border-t border-gray-100 mt-4", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " MPE Team · Built by Alex Li"
    ] })
  ] });
}
export {
  ToolDetail as component
};

import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { a as Route } from "./router-DktSvPdb.js";
function EmbedSandbox() {
  const tool = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col bg-gray-50", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-4 shrink-0", children: [
      /* @__PURE__ */ jsx(Link, { to: "/", className: "text-blue-600 text-sm font-medium hover:underline", children: "← Back to App Store" }),
      /* @__PURE__ */ jsx("span", { className: "text-gray-300", children: "|" }),
      /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-gray-700", children: tool.name })
    ] }),
    /* @__PURE__ */ jsx("iframe", { src: tool.embedUrl, title: tool.name, className: "flex-1 w-full border-none", sandbox: "allow-scripts allow-same-origin allow-forms allow-popups allow-downloads", style: {
      minHeight: "calc(100vh - 52px)"
    } })
  ] });
}
export {
  EmbedSandbox as component
};

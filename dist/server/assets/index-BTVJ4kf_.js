import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { t as tools, i as isToolAvailable } from "./router-DktSvPdb.js";
function AppStoreHome() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-gray-100 flex flex-col", children: [
    /* @__PURE__ */ jsxs("nav", { className: "bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("span", { className: "text-lg font-bold text-gray-900", children: "MPE App Store" }),
      /* @__PURE__ */ jsxs("span", { className: "text-sm text-gray-500", children: [
        "Author:",
        " ",
        /* @__PURE__ */ jsx("a", { href: "#", className: "text-blue-600 hover:underline", children: "Alex Li" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "h-1 bg-blue-600" }),
    /* @__PURE__ */ jsxs("section", { className: "bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 text-white py-20 px-6 text-center", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl font-extrabold mb-6 max-w-3xl mx-auto leading-tight tracking-tight", children: "AI-Powered Smart Manufacturing, a New Era of Team Tools" }),
      /* @__PURE__ */ jsx("p", { className: "text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed", children: "This is the AI plugin library for our MPE team - bringing together core capabilities like data analysis and image processing to make every small tool a productivity booster." })
    ] }),
    /* @__PURE__ */ jsx("main", { className: "max-w-5xl mx-auto px-6 py-16 flex-1 w-full", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: [
      tools.map((tool, index) => {
        const available = isToolAvailable(tool);
        const linkTo = tool.type === "embed" ? "/embed/$toolId" : "/$toolId";
        return /* @__PURE__ */ jsxs(Link, { to: linkTo, params: {
          toolId: tool.id
        }, className: "group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-200 flex flex-col items-center text-center", children: [
          /* @__PURE__ */ jsx("div", { className: "w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-4xl mb-5 group-hover:scale-105 transition-transform duration-200", children: tool.icon }),
          /* @__PURE__ */ jsxs("h3", { className: "font-bold text-gray-900 text-lg mb-3", children: [
            index + 1,
            ". ",
            tool.name
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-500 leading-relaxed mb-6", children: tool.description }),
          /* @__PURE__ */ jsx("span", { className: available ? "mt-auto inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors duration-200" : "mt-auto inline-block bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-2.5 rounded-full text-sm border border-gray-300 transition-colors duration-200", children: available ? "Open Tool" : "Coming Soon" })
        ] }, tool.id);
      }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-2xl p-8 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 flex items-center justify-center text-gray-300 text-4xl mb-4", children: "+" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-400 font-medium", children: "Add New Tool" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("footer", { className: "bg-gray-100 text-center py-10 text-sm text-gray-400 border-t border-gray-200", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " MPE Team. AI-driven collaborative platform for smart manufacturing."
    ] })
  ] });
}
export {
  AppStoreHome as component
};

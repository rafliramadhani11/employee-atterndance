import { t as dashboard } from "./routes-TH8ixfsG.js";
import { t as AppHeader } from "./app-header-FSlp3Zwj.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Home } from "lucide-react";
//#region resources/js/pages/app/dashboard.tsx
function Dashbaord() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(AppHeader, { items: [{
		icon: Home,
		name: "Dashboard",
		url: dashboard.url()
	}] }), /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx("div", {
		className: "flex flex-1 flex-col",
		children: /* @__PURE__ */ jsx("div", {
			className: "@container/main flex flex-1 flex-col gap-2",
			children: /* @__PURE__ */ jsx("div", {
				className: "flex flex-col gap-4 py-4 md:gap-6 md:py-6",
				children: /* @__PURE__ */ jsx("div", {
					className: "px-4 lg:px-6",
					children: "This is Dashbaord page"
				})
			})
		})
	}) })] });
}
//#endregion
export { Dashbaord as default };

//# sourceMappingURL=dashboard-BPto-1qx.js.map
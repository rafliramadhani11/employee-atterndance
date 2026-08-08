import { n as cn } from "./button-kwSuQHii.js";
import { p as SidebarTrigger } from "./sidebar-B1gu8HVt.js";
import { n as Separator } from "./wayfinder-DWR5gBF9.js";
import { t as DarkModeToggle } from "./dark-mode-toggle-C-q8E6OZ.js";
import { Link, usePage } from "@inertiajs/react";
import React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChevronRightIcon } from "lucide-react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
//#region resources/js/components/ui/breadcrumb.tsx
function Breadcrumb({ className, ...props }) {
	return /* @__PURE__ */ jsx("nav", {
		"aria-label": "breadcrumb",
		"data-slot": "breadcrumb",
		className: cn(className),
		...props
	});
}
function BreadcrumbList({ className, ...props }) {
	return /* @__PURE__ */ jsx("ol", {
		"data-slot": "breadcrumb-list",
		className: cn("flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground", className),
		...props
	});
}
function BreadcrumbItem({ className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "breadcrumb-item",
		className: cn("inline-flex items-center gap-1", className),
		...props
	});
}
function BreadcrumbLink({ className, render, ...props }) {
	return useRender({
		defaultTagName: "a",
		props: mergeProps({ className: cn("transition-colors hover:text-foreground", className) }, props),
		render,
		state: { slot: "breadcrumb-link" }
	});
}
function BreadcrumbPage({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "breadcrumb-page",
		role: "link",
		"aria-disabled": "true",
		"aria-current": "page",
		className: cn("font-normal text-foreground", className),
		...props
	});
}
function BreadcrumbSeparator({ children, className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "breadcrumb-separator",
		role: "presentation",
		"aria-hidden": "true",
		className: cn("[&>svg]:size-3.5", className),
		...props,
		children: children ?? /* @__PURE__ */ jsx(ChevronRightIcon, {})
	});
}
//#endregion
//#region resources/js/components/app-header.tsx
function AppHeader({ items }) {
	const { url } = usePage();
	return /* @__PURE__ */ jsx("header", {
		className: "flex h-12 shrink-0 items-center gap-2 border-b ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-4",
			children: [
				/* @__PURE__ */ jsx(SidebarTrigger, { className: "-ml-1" }),
				/* @__PURE__ */ jsx(Separator, {
					orientation: "vertical",
					className: "mx-2 data-[orientation=vertical]:h-6"
				}),
				/* @__PURE__ */ jsx(Breadcrumb, { children: /* @__PURE__ */ jsx(BreadcrumbList, { children: items.map((item, index) => {
					const isCurrentPage = url === item.url;
					const isLastItem = index === items.length - 1;
					return /* @__PURE__ */ jsxs(React.Fragment, { children: [/* @__PURE__ */ jsx(BreadcrumbItem, { children: isCurrentPage ? /* @__PURE__ */ jsxs(BreadcrumbPage, {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx(item.icon, { className: "size-4" }), item.name]
					}) : /* @__PURE__ */ jsx(BreadcrumbLink, { render: /* @__PURE__ */ jsxs(Link, {
						href: item.url,
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx(item.icon, { className: "size-4" }), item.name]
					}) }) }), !isLastItem && /* @__PURE__ */ jsx(BreadcrumbSeparator, {})] }, item.name);
				}) }) }),
				/* @__PURE__ */ jsx("div", {
					className: "ml-auto flex items-center -mr-1",
					children: /* @__PURE__ */ jsx(DarkModeToggle, {})
				})
			]
		})
	});
}
//#endregion
export { AppHeader as t };

//# sourceMappingURL=app-header-FSlp3Zwj.js.map
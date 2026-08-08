import { n as toast, t as Toaster } from "./assets/toast-0BnWnTYl.js";
import { a as SidebarGroupContent, c as SidebarInset, d as SidebarMenuItem, f as SidebarProvider, i as SidebarGroup, l as SidebarMenu, m as useSidebar, n as SidebarContent, o as SidebarGroupLabel, r as SidebarFooter, s as SidebarHeader, t as Sidebar, u as SidebarMenuButton } from "./assets/sidebar-B1gu8HVt.js";
import { t as queryParams } from "./assets/wayfinder-DWR5gBF9.js";
import { t as dashboard } from "./assets/routes-TH8ixfsG.js";
import { t as index } from "./assets/user-C0cB0u28.js";
import { a as DropdownMenuGroup, c as DropdownMenuTrigger, i as DropdownMenuContent, o as DropdownMenuItem, r as DropdownMenu, s as DropdownMenuLabel, t as ThemeProvider } from "./assets/theme-provider-DobdwDRa.js";
import { Link, createInertiaApp, router, usePage } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChevronsUpDown, Home, LogOut, QrCode, User2, Users } from "lucide-react";
import createServer from "@inertiajs/react/server";
import { renderToString } from "react-dom/server";
//#region node_modules/laravel-vite-plugin/inertia-helpers/index.js
async function resolvePageComponent(path, pages) {
	for (const p of Array.isArray(path) ? path : [path]) {
		const page = pages[p];
		if (typeof page === "undefined") continue;
		return typeof page === "function" ? page() : page;
	}
	throw new Error(`Page not found: ${path}`);
}
//#endregion
//#region resources/js/components/app-sidebar-header.tsx
function AppSidebarHeader() {
	return /* @__PURE__ */ jsx(SidebarHeader, {
		className: "m-2",
		children: /* @__PURE__ */ jsx(SidebarMenu, { children: /* @__PURE__ */ jsxs(SidebarMenuItem, {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ jsx(QrCode, {}), " Employee Attendance"]
		}) })
	});
}
//#endregion
//#region resources/js/components/app-sidebar-content.tsx
function AppSidebarContent() {
	const { url } = usePage();
	const pageList = [{
		icon: Home,
		name: "Dashboard",
		url: dashboard.url()
	}, {
		icon: Users,
		name: "Users",
		url: index.url()
	}];
	return /* @__PURE__ */ jsx(SidebarContent, { children: /* @__PURE__ */ jsxs(SidebarGroup, { children: [/* @__PURE__ */ jsx(SidebarGroupLabel, { children: "Application" }), /* @__PURE__ */ jsx(SidebarGroupContent, { children: /* @__PURE__ */ jsx(SidebarMenu, {
		className: "space-y-1",
		children: pageList.map((page) => /* @__PURE__ */ jsx(SidebarMenuItem, { children: /* @__PURE__ */ jsx(SidebarMenuButton, {
			isActive: url === page.url,
			render: /* @__PURE__ */ jsxs(Link, {
				href: page.url,
				className: "flex items-center gap-3",
				children: [page.icon && /* @__PURE__ */ jsx(page.icon, { className: "size-4" }), /* @__PURE__ */ jsx("span", { children: page.name })]
			})
		}) }, page.name))
	}) })] }) });
}
//#endregion
//#region resources/js/routes/auth/index.ts
/**
* @see \App\Http\Controllers\AuthController::login
* @see app/Http/Controllers/AuthController.php:15
* @route '/login'
*/
var login = (options) => ({
	url: login.url(options),
	method: "post"
});
login.definition = {
	methods: ["post"],
	url: "/login"
};
/**
* @see \App\Http\Controllers\AuthController::login
* @see app/Http/Controllers/AuthController.php:15
* @route '/login'
*/
login.url = (options) => {
	return login.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\AuthController::login
* @see app/Http/Controllers/AuthController.php:15
* @route '/login'
*/
login.post = (options) => ({
	url: login.url(options),
	method: "post"
});
/**
* @see \App\Http\Controllers\AuthController::register
* @see app/Http/Controllers/AuthController.php:30
* @route '/register'
*/
var register = (options) => ({
	url: register.url(options),
	method: "post"
});
register.definition = {
	methods: ["post"],
	url: "/register"
};
/**
* @see \App\Http\Controllers\AuthController::register
* @see app/Http/Controllers/AuthController.php:30
* @route '/register'
*/
register.url = (options) => {
	return register.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\AuthController::register
* @see app/Http/Controllers/AuthController.php:30
* @route '/register'
*/
register.post = (options) => ({
	url: register.url(options),
	method: "post"
});
/**
* @see \App\Http\Controllers\AuthController::logout
* @see app/Http/Controllers/AuthController.php:39
* @route '/app/logout'
*/
var logout = (options) => ({
	url: logout.url(options),
	method: "post"
});
logout.definition = {
	methods: ["post"],
	url: "/app/logout"
};
/**
* @see \App\Http\Controllers\AuthController::logout
* @see app/Http/Controllers/AuthController.php:39
* @route '/app/logout'
*/
logout.url = (options) => {
	return logout.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\AuthController::logout
* @see app/Http/Controllers/AuthController.php:39
* @route '/app/logout'
*/
logout.post = (options) => ({
	url: logout.url(options),
	method: "post"
});
Object.assign(login, login), Object.assign(register, register), Object.assign(logout, logout);
//#endregion
//#region resources/js/components/app-sidebar-footer.tsx
function AppSidebarFooter() {
	const page = usePage();
	const { isMobile } = useSidebar();
	const handleLogout = () => {
		router.post(logout(), void 0, { onSuccess: () => {
			toast.add({
				type: "success",
				title: "You have been logged out. ",
				description: "See you next time!",
				priority: "high"
			});
		} });
	};
	return /* @__PURE__ */ jsx(SidebarFooter, { children: /* @__PURE__ */ jsx(SidebarMenu, { children: /* @__PURE__ */ jsx(SidebarMenuItem, { children: /* @__PURE__ */ jsxs(DropdownMenu, { children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, { render: /* @__PURE__ */ jsxs(SidebarMenuButton, {
		size: "lg",
		className: "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground",
				children: /* @__PURE__ */ jsx(User2, { className: "size-4" })
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex flex-col gap-0.5 leading-none",
				children: /* @__PURE__ */ jsx("span", {
					className: "font-medium",
					children: page.props.auth.user?.name
				})
			}),
			/* @__PURE__ */ jsx(ChevronsUpDown, { className: "ml-auto" })
		]
	}) }), /* @__PURE__ */ jsx(DropdownMenuContent, {
		side: isMobile ? "bottom" : "top",
		align: "end",
		sideOffset: 4,
		children: /* @__PURE__ */ jsxs(DropdownMenuGroup, {
			className: "space-y-1",
			children: [/* @__PURE__ */ jsx(DropdownMenuLabel, { children: "My Account" }), /* @__PURE__ */ jsxs(DropdownMenuItem, {
				onClick: handleLogout,
				variant: "destructive",
				children: [/* @__PURE__ */ jsx(LogOut, {}), " Logout"]
			})]
		})
	})] }) }) }) });
}
//#endregion
//#region resources/js/components/app-sidebar.tsx
function AppSidebar() {
	return /* @__PURE__ */ jsxs(Sidebar, {
		variant: "inset",
		children: [
			/* @__PURE__ */ jsx(AppSidebarHeader, {}),
			/* @__PURE__ */ jsx(AppSidebarContent, {}),
			/* @__PURE__ */ jsx(AppSidebarFooter, {})
		]
	});
}
//#endregion
//#region resources/js/layouts/app/app-sidebar-layout.tsx
function AppSidebarLayout({ children }) {
	return /* @__PURE__ */ jsxs(SidebarProvider, { children: [/* @__PURE__ */ jsx(AppSidebar, {}), /* @__PURE__ */ jsx(SidebarInset, { children })] });
}
//#endregion
//#region resources/js/layouts/app-layout.tsx
function AppLayout({ children }) {
	return /* @__PURE__ */ jsx(ThemeProvider, { children: /* @__PURE__ */ jsxs(AppSidebarLayout, { children: [children, /* @__PURE__ */ jsx(Toaster, {})] }) });
}
//#endregion
//#region resources/js/layouts/auth/auth-simple-layout.tsx
function AuthSimpleLayout({ children, title, description }) {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10",
		children: /* @__PURE__ */ jsx("div", {
			className: "w-full max-w-sm",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-center gap-4",
					children: [/* @__PURE__ */ jsxs(Link, {
						href: "/",
						className: "flex flex-col items-center gap-2 font-medium",
						children: [/* @__PURE__ */ jsx("div", {
							className: "mb-1 flex h-12 w-12 items-center justify-center rounded-md",
							children: /* @__PURE__ */ jsx(QrCode, { className: "size-full" })
						}), /* @__PURE__ */ jsx("span", {
							className: "sr-only",
							children: title
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "space-y-2 text-center",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "text-xl font-medium",
							children: title
						}), /* @__PURE__ */ jsx("p", {
							className: "text-center text-sm text-muted-foreground",
							children: description
						})]
					})]
				}), children]
			})
		})
	});
}
//#endregion
//#region resources/js/layouts/auth-layout.tsx
function AuthLayout({ title = "Employee Attendance", description = "", children }) {
	return /* @__PURE__ */ jsxs(AuthSimpleLayout, {
		title,
		description,
		children: [children, /* @__PURE__ */ jsx(Toaster, {})]
	});
}
//#endregion
//#region resources/js/app.tsx
var appName = "Laravel";
var render = await createInertiaApp({
	strictMode: true,
	title: (title) => title ? `${title} - ${appName}` : appName,
	layout: (name) => {
		switch (true) {
			case name === "welcome": return null;
			case name.startsWith("auth/"): return AuthLayout;
			case name.startsWith("app/"): return AppLayout;
		}
	},
	resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, /* #__PURE__ */ Object.assign({
		"./pages/app/dashboard.tsx": () => import("./assets/dashboard-BPto-1qx.js"),
		"./pages/app/user/index.tsx": () => import("./assets/user-D0kFc26w.js"),
		"./pages/auth/login.tsx": () => import("./assets/login-BH4wSSAu.js"),
		"./pages/auth/register.tsx": () => import("./assets/register-C6bsZnf8.js"),
		"./pages/welcome.tsx": () => import("./assets/welcome-D8r98938.js")
	})),
	progress: { color: "oklch(0.555 0.163 48.998)" }
});
var renderPage = (page) => render(page, renderToString);
createServer(renderPage);
//#endregion
export { renderPage as default };

//# sourceMappingURL=app.js.map
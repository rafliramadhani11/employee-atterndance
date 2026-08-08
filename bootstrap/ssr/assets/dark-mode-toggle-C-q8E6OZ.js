import { t as Button } from "./button-kwSuQHii.js";
import { c as DropdownMenuTrigger, i as DropdownMenuContent, n as useTheme, o as DropdownMenuItem, r as DropdownMenu } from "./theme-provider-DobdwDRa.js";
import "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { Moon, Sun } from "lucide-react";
//#region resources/js/components/dark-mode-toggle.tsx
function DarkModeToggle({ className }) {
	const { setTheme } = useTheme();
	return /* @__PURE__ */ jsxs(DropdownMenu, { children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, { render: /* @__PURE__ */ jsxs(Button, {
		size: "lg",
		variant: "ghost",
		className: "rounded-full ",
		children: [
			/* @__PURE__ */ jsx(Sun, { className: "h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" }),
			/* @__PURE__ */ jsx(Moon, { className: "absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" }),
			/* @__PURE__ */ jsx("span", {
				className: "sr-only",
				children: "Toggle theme"
			})
		]
	}) }), /* @__PURE__ */ jsxs(DropdownMenuContent, {
		align: "end",
		children: [
			/* @__PURE__ */ jsx(DropdownMenuItem, {
				onClick: () => setTheme("light"),
				children: "Light"
			}),
			/* @__PURE__ */ jsx(DropdownMenuItem, {
				onClick: () => setTheme("dark"),
				children: "Dark"
			}),
			/* @__PURE__ */ jsx(DropdownMenuItem, {
				onClick: () => setTheme("system"),
				children: "System"
			})
		]
	})] });
}
//#endregion
export { DarkModeToggle as t };

//# sourceMappingURL=dark-mode-toggle-C-q8E6OZ.js.map
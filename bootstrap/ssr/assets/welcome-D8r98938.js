import { t as Toaster } from "./toast-0BnWnTYl.js";
import { t as ThemeProvider } from "./theme-provider-DobdwDRa.js";
import { t as DarkModeToggle } from "./dark-mode-toggle-C-q8E6OZ.js";
import { Head, Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/pages/welcome.tsx
function Welcome() {
	return /* @__PURE__ */ jsxs(ThemeProvider, { children: [
		/* @__PURE__ */ jsx(Head, { title: "Welcome" }),
		/* @__PURE__ */ jsx("main", {
			className: "min-h-screen bg-background text-foreground transition-colors duration-300",
			children: /* @__PURE__ */ jsxs("section", {
				className: "relative overflow-hidden",
				children: [
					/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,color-mix(in_oklab,var(--color-primary)_12%,transparent)_0%,transparent_32%)] dark:bg-[radial-gradient(circle_at_top_left,color-mix(in_oklab,var(--color-primary)_18%,transparent)_0%,transparent_34%)]" }),
					/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(circle_at_bottom_right,color-mix(in_oklab,var(--color-sidebar-primary)_10%,transparent)_0%,transparent_42%)] opacity-80 dark:opacity-100" }),
					/* @__PURE__ */ jsx("div", {
						className: "absolute right-6 top-6 z-20 sm:right-8 sm:top-8",
						children: /* @__PURE__ */ jsx("div", {
							className: "rounded-full border border-border bg-background/80 p-1 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/70 dark:bg-background/60 dark:shadow-black/20",
							children: /* @__PURE__ */ jsx(DarkModeToggle, {})
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,420px)] lg:px-10",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("div", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase shadow-sm backdrop-blur dark:bg-card/60",
								children: [/* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-primary" }), "Employee Attendance"]
							}),
							/* @__PURE__ */ jsxs("h1", {
								className: "mt-6 max-w-[10ch] text-5xl leading-none font-semibold tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl",
								children: [
									"Track attendance with a",
									/* @__PURE__ */ jsx("span", {
										className: "text-primary",
										children: "clean"
									}),
									" and modern experience."
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg",
								children: "A simple landing section for your app with clear hierarchy, warm brand accents, and direct entry points for new and returning users."
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-8 flex flex-col gap-3 sm:flex-row",
								children: [/* @__PURE__ */ jsx(Link, {
									href: "/register",
									className: "inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_16px_32px_color-mix(in_oklab,var(--color-primary)_22%,transparent)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_color-mix(in_oklab,var(--color-primary)_28%,transparent)]",
									children: "Register"
								}), /* @__PURE__ */ jsx(Link, {
									href: "/login",
									className: "inline-flex h-12 items-center justify-center rounded-2xl border border-border bg-background/80 px-6 text-sm font-semibold text-foreground transition duration-200 hover:bg-accent hover:text-accent-foreground dark:bg-card/40",
									children: "Login"
								})]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-5 text-sm text-muted-foreground",
								children: "Built for teams that want a fast and professional attendance workflow."
							})
						] }), /* @__PURE__ */ jsx("div", {
							className: "rounded-[28px] border border-border/80 bg-card/90 p-4 shadow-[0_24px_64px_rgba(15,23,42,0.08)] backdrop-blur transition-colors duration-300 dark:bg-card/70 dark:shadow-[0_24px_64px_rgba(0,0,0,0.32)]",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl border border-border bg-background/90 p-4 transition-colors duration-300 sm:p-5 dark:bg-background/70",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "mb-6 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ jsx("div", {
											className: "grid h-10 w-10 place-items-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground",
											children: "EA"
										}), /* @__PURE__ */ jsx("div", {
											className: "text-sm font-semibold tracking-tight",
											children: "Employee Attendance"
										})]
									}), /* @__PURE__ */ jsx("div", {
										className: "rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary dark:bg-primary/15",
										children: "Live"
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "rounded-3xl border border-border bg-secondary/30 p-5 transition-colors duration-300 dark:bg-secondary/40",
									children: [
										/* @__PURE__ */ jsx("h2", {
											className: "text-2xl font-semibold tracking-tight text-foreground",
											children: "Today’s Overview"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-2 text-sm leading-7 text-muted-foreground",
											children: "Monitor check-ins, late arrivals, and employee activity from one simple dashboard."
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-5 space-y-3",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between rounded-2xl border border-border bg-background/90 px-4 py-3 transition-colors duration-300 dark:bg-background/60",
													children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
														className: "text-sm font-semibold text-foreground",
														children: "Checked In"
													}), /* @__PURE__ */ jsx("p", {
														className: "text-xs text-muted-foreground",
														children: "182 employees"
													})] }), /* @__PURE__ */ jsx("span", {
														className: "rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15",
														children: "84%"
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between rounded-2xl border border-border bg-background/90 px-4 py-3 transition-colors duration-300 dark:bg-background/60",
													children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
														className: "text-sm font-semibold text-foreground",
														children: "On Time"
													}), /* @__PURE__ */ jsx("p", {
														className: "text-xs text-muted-foreground",
														children: "Strong morning attendance"
													})] }), /* @__PURE__ */ jsx("span", {
														className: "rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15",
														children: "76%"
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between rounded-2xl border border-border bg-background/90 px-4 py-3 transition-colors duration-300 dark:bg-background/60",
													children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
														className: "text-sm font-semibold text-foreground",
														children: "Remote Staff"
													}), /* @__PURE__ */ jsx("p", {
														className: "text-xs text-muted-foreground",
														children: "Flexible work visibility"
													})] }), /* @__PURE__ */ jsx("span", {
														className: "rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15",
														children: "38%"
													})]
												})
											]
										})
									]
								})]
							})
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ jsx(Toaster, {})
	] });
}
//#endregion
export { Welcome as default };

//# sourceMappingURL=welcome-D8r98938.js.map
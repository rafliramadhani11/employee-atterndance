import { jsx, jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Button } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import { Input } from "@base-ui/react/input";
import { Toast } from "@base-ui/react/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
//#region resources/js/lib/utils.ts
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region resources/js/components/ui/card.tsx
function Card({ className, size = "default", ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card",
		"data-size": size,
		className: cn("group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", className),
		...props
	});
}
function CardHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-header",
		className: cn("group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)", className),
		...props
	});
}
function CardTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-title",
		className: cn("font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm", className),
		...props
	});
}
function CardDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-description",
		className: cn("text-sm text-muted-foreground", className),
		...props
	});
}
function CardAction({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-action",
		className: cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className),
		...props
	});
}
function CardContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-content",
		className: cn("px-(--card-spacing)", className),
		...props
	});
}
function CardFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-footer",
		className: cn("flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)", className),
		...props
	});
}
//#endregion
//#region resources/js/components/ui/button.tsx
var buttonVariants = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/80",
			outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
			ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
			destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
			lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			icon: "size-8",
			"icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
			"icon-lg": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button$1({ className, variant = "default", size = "default", ...props }) {
	return /* @__PURE__ */ jsx(Button, {
		"data-slot": "button",
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
//#endregion
//#region resources/js/components/ui/label.tsx
function Label({ className, ...props }) {
	return /* @__PURE__ */ jsx("label", {
		"data-slot": "label",
		className: cn("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className),
		...props
	});
}
//#endregion
//#region resources/js/components/ui/field.tsx
var fieldVariants = cva("group/field flex w-full gap-2 data-[invalid=true]:text-destructive", {
	variants: { orientation: {
		vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
		horizontal: "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
		responsive: "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
	} },
	defaultVariants: { orientation: "vertical" }
});
function Field({ className, orientation = "vertical", ...props }) {
	return /* @__PURE__ */ jsx("div", {
		role: "group",
		"data-slot": "field",
		"data-orientation": orientation,
		className: cn(fieldVariants({ orientation }), className),
		...props
	});
}
function FieldLabel({ className, ...props }) {
	return /* @__PURE__ */ jsx(Label, {
		"data-slot": "field-label",
		className: cn("group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10", "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col", className),
		...props
	});
}
function FieldError({ className, children, errors, ...props }) {
	const content = useMemo(() => {
		if (children) return children;
		if (!errors?.length) return null;
		const uniqueErrors = [...new Map(errors.map((error) => [error?.message, error])).values()];
		if (uniqueErrors?.length == 1) return uniqueErrors[0]?.message;
		return /* @__PURE__ */ jsx("ul", {
			className: "ml-4 flex list-disc flex-col gap-1",
			children: uniqueErrors.map((error, index) => error?.message && /* @__PURE__ */ jsx("li", { children: error.message }, index))
		});
	}, [children, errors]);
	if (!content) return null;
	return /* @__PURE__ */ jsx("div", {
		role: "alert",
		"data-slot": "field-error",
		className: cn("text-sm font-normal text-destructive", className),
		...props,
		children: content
	});
}
//#endregion
//#region resources/js/components/ui/input.tsx
function Input$1({ className, type, ...props }) {
	return /* @__PURE__ */ jsx(Input, {
		type,
		"data-slot": "input",
		className: cn("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className),
		...props
	});
}
Toast.createToastManager();
Toast.createToastManager;
Toast.useToastManager;
//#endregion
//#region resources/js/components/auth/register-form.tsx
var formSchema = z.object({
	name: z.string().min(3, { message: "Must be at least 3 characters" }),
	email: z.string().email({ message: "Must be an email" }),
	password: z.string().min(3, { message: "Must be at least 3 characters" }),
	password_confirmation: z.string().min(3, { message: "Must be at least 3 characters" })
}).refine((data) => data.password === data.password_confirmation, {
	message: "Password does not match",
	path: ["password_confirmation"]
});
function RegisterForm() {
	const form = useForm({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			password_confirmation: ""
		},
		mode: "onBlur"
	});
	function onSubmit(data) {
		console.log(data);
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: form.handleSubmit(onSubmit),
		children: [/* @__PURE__ */ jsxs(CardContent, {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ jsx(Controller, {
					name: "name",
					control: form.control,
					render: ({ field, fieldState }) => /* @__PURE__ */ jsxs(Field, {
						"data-invalid": fieldState.invalid,
						children: [
							/* @__PURE__ */ jsx(FieldLabel, {
								htmlFor: "name",
								children: "Name"
							}),
							/* @__PURE__ */ jsx(Input$1, {
								...field,
								"aria-invalid": fieldState.invalid,
								id: "name",
								autoComplete: "off"
							}),
							fieldState.invalid && /* @__PURE__ */ jsx(FieldError, {
								className: "text-xs",
								errors: [fieldState.error]
							})
						]
					})
				}),
				/* @__PURE__ */ jsx(Controller, {
					name: "email",
					control: form.control,
					render: ({ field, fieldState }) => /* @__PURE__ */ jsxs(Field, {
						"data-invalid": fieldState.invalid,
						children: [
							/* @__PURE__ */ jsx(FieldLabel, {
								htmlFor: "email",
								children: "Email"
							}),
							/* @__PURE__ */ jsx(Input$1, {
								...field,
								"aria-invalid": fieldState.invalid,
								id: "email",
								autoComplete: "off"
							}),
							fieldState.invalid && /* @__PURE__ */ jsx(FieldError, {
								className: "text-xs",
								errors: [fieldState.error]
							})
						]
					})
				}),
				/* @__PURE__ */ jsx(Controller, {
					name: "password",
					control: form.control,
					render: ({ field, fieldState }) => /* @__PURE__ */ jsxs(Field, {
						"data-invalid": fieldState.invalid,
						children: [
							/* @__PURE__ */ jsx(FieldLabel, {
								htmlFor: "password",
								children: "Password"
							}),
							/* @__PURE__ */ jsx(Input$1, {
								...field,
								"aria-invalid": fieldState.invalid,
								type: "password",
								id: "password",
								autoComplete: "off"
							}),
							fieldState.invalid && /* @__PURE__ */ jsx(FieldError, {
								className: "text-xs",
								errors: [fieldState.error]
							})
						]
					})
				}),
				/* @__PURE__ */ jsx(Controller, {
					name: "password_confirmation",
					control: form.control,
					render: ({ field, fieldState }) => /* @__PURE__ */ jsxs(Field, {
						"data-invalid": fieldState.invalid,
						children: [
							/* @__PURE__ */ jsx(FieldLabel, {
								htmlFor: "password_confirmation",
								children: "Password Confirmation"
							}),
							/* @__PURE__ */ jsx(Input$1, {
								...field,
								"aria-invalid": fieldState.invalid,
								type: "password",
								id: "password_confirmation",
								autoComplete: "off"
							}),
							fieldState.invalid && /* @__PURE__ */ jsx(FieldError, {
								className: "text-xs",
								errors: [fieldState.error]
							})
						]
					})
				})
			]
		}), /* @__PURE__ */ jsx(CardFooter, {
			className: "mt-3",
			children: /* @__PURE__ */ jsx(Button$1, {
				type: "submit",
				className: "w-full",
				children: "Register"
			})
		})]
	});
}
//#endregion
//#region resources/js/pages/auth/register.tsx
function Register() {
	return /* @__PURE__ */ jsxs(Card, {
		className: "m-6",
		children: [/* @__PURE__ */ jsxs(CardHeader, { children: [
			/* @__PURE__ */ jsx(CardTitle, { children: "Register" }),
			/* @__PURE__ */ jsx(CardDescription, { children: "Register ur account below" }),
			/* @__PURE__ */ jsx(CardAction, { children: /* @__PURE__ */ jsx(Button$1, {
				variant: "link",
				children: "Login"
			}) })
		] }), /* @__PURE__ */ jsx(RegisterForm, {})]
	});
}
//#endregion
export { Register as default };

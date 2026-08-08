import { n as cn, t as Button } from "./button-kwSuQHii.js";
import { n as toast } from "./toast-0BnWnTYl.js";
import { r as Input } from "./wayfinder-DWR5gBF9.js";
import { r as register } from "./routes-TH8ixfsG.js";
import { a as CardFooter, i as CardDescription, n as CardAction, o as CardHeader, r as CardContent, s as CardTitle, t as Card } from "./card-DXWAeY9j.js";
import { i as AuthController, n as FieldError, r as FieldLabel, t as Field } from "./field-kSCoR3Dg.js";
import { Link, usePage } from "@inertiajs/react";
import "react";
import { cva } from "class-variance-authority";
import { jsx, jsxs } from "react/jsx-runtime";
import { AlertCircleIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { router as router$1 } from "@inertiajs/core";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
//#region resources/js/components/ui/alert.tsx
var alertVariants = cva("group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4", {
	variants: { variant: {
		default: "bg-card text-card-foreground",
		destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current"
	} },
	defaultVariants: { variant: "default" }
});
function Alert({ className, variant, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "alert",
		role: "alert",
		className: cn(alertVariants({ variant }), className),
		...props
	});
}
function AlertTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "alert-title",
		className: cn("font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground", className),
		...props
	});
}
//#endregion
//#region resources/js/components/auth/login-form.tsx
var formSchema = z.object({
	email: z.string().email({ message: "Must be an email" }),
	password: z.string().min(3, { message: "At least 3 characters" })
});
function LoginForm() {
	const { errors } = usePage().props;
	const form = useForm({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: "",
			password: ""
		},
		mode: "onBlur"
	});
	const toastSuccess = () => toast.add({
		type: "success",
		title: "Welcome back! ",
		description: "You are now logged in.",
		priority: "high"
	});
	function onSubmit(data) {
		router$1.post(AuthController.login(), data, { onSuccess: () => toastSuccess() });
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: form.handleSubmit(onSubmit),
		children: [/* @__PURE__ */ jsxs(CardContent, {
			className: "space-y-3",
			children: [
				errors.email && /* @__PURE__ */ jsxs(Alert, {
					variant: "destructive",
					children: [/* @__PURE__ */ jsx(AlertCircleIcon, {}), /* @__PURE__ */ jsx(AlertTitle, { children: errors.email })]
				}),
				/* @__PURE__ */ jsx(Controller, {
					name: "email",
					control: form.control,
					render: ({ field, fieldState }) => /* @__PURE__ */ jsxs(Field, { children: [
						/* @__PURE__ */ jsx(FieldLabel, { children: "Email" }),
						/* @__PURE__ */ jsx(Input, {
							...field,
							"aria-invalid": fieldState.invalid,
							id: "email",
							autoComplete: "on"
						}),
						fieldState.invalid && /* @__PURE__ */ jsx(FieldError, {
							className: "text-xs",
							errors: [fieldState.error]
						})
					] })
				}),
				/* @__PURE__ */ jsx(Controller, {
					name: "password",
					control: form.control,
					render: ({ field, fieldState }) => /* @__PURE__ */ jsxs(Field, { children: [
						/* @__PURE__ */ jsx(FieldLabel, { children: "Password" }),
						/* @__PURE__ */ jsx(Input, {
							...field,
							"aria-invalid": fieldState.invalid,
							id: "password",
							autoComplete: "on",
							type: "password"
						}),
						fieldState.invalid && /* @__PURE__ */ jsx(FieldError, {
							className: "text-xs",
							errors: [fieldState.error]
						})
					] })
				})
			]
		}), /* @__PURE__ */ jsx(CardFooter, {
			className: "mt-3",
			children: /* @__PURE__ */ jsx(Button, {
				type: "submit",
				className: "w-full",
				children: "Login"
			})
		})]
	});
}
//#endregion
//#region resources/js/pages/auth/login.tsx
function Login() {
	return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [
		/* @__PURE__ */ jsx(CardTitle, { children: "Login" }),
		/* @__PURE__ */ jsx(CardDescription, { children: "Login ur account below" }),
		/* @__PURE__ */ jsx(CardAction, { children: /* @__PURE__ */ jsx(Link, {
			href: register(),
			children: /* @__PURE__ */ jsx(Button, {
				variant: "link",
				children: "Register"
			})
		}) })
	] }), /* @__PURE__ */ jsx(LoginForm, {})] });
}
//#endregion
export { Login as default };

//# sourceMappingURL=login-BH4wSSAu.js.map
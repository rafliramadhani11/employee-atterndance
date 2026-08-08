import { t as Button } from "./button-kwSuQHii.js";
import { n as toast } from "./toast-0BnWnTYl.js";
import { r as Input } from "./wayfinder-DWR5gBF9.js";
import { n as login } from "./routes-TH8ixfsG.js";
import { a as CardFooter, i as CardDescription, n as CardAction, o as CardHeader, r as CardContent, s as CardTitle, t as Card } from "./card-DXWAeY9j.js";
import { i as AuthController, n as FieldError, r as FieldLabel, t as Field } from "./field-kSCoR3Dg.js";
import { Link, router } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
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
	function toastSuccess() {
		toast.add({
			type: "success",
			title: "Account successfully created! ",
			description: "You are now logged in.",
			priority: "high"
		});
	}
	function onSubmit(data) {
		router.post(AuthController.store(), data, {
			onSuccess: () => toastSuccess(),
			onError: (errors) => {
				if (errors.email) form.setError("email", {
					type: "server",
					message: errors.email
				});
			}
		});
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
							/* @__PURE__ */ jsx(Input, {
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
							/* @__PURE__ */ jsx(Input, {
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
							/* @__PURE__ */ jsx(Input, {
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
							/* @__PURE__ */ jsx(Input, {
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
			children: /* @__PURE__ */ jsx(Button, {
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
	return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [
		/* @__PURE__ */ jsx(CardTitle, { children: "Register" }),
		/* @__PURE__ */ jsx(CardDescription, { children: "Register ur account below" }),
		/* @__PURE__ */ jsx(CardAction, { children: /* @__PURE__ */ jsx(Link, {
			href: login(),
			children: /* @__PURE__ */ jsx(Button, {
				variant: "link",
				children: "Login"
			})
		}) })
	] }), /* @__PURE__ */ jsx(RegisterForm, {})] });
}
//#endregion
export { Register as default };

//# sourceMappingURL=register-C6bsZnf8.js.map
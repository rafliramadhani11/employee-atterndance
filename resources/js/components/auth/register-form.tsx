import { CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { router, usePage } from "@inertiajs/react";
import { toast } from "@/components/ui/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import AuthController from "@/actions/App/Http/Controllers/AuthController";
import * as z from "zod";

const formSchema = z
    .object({
        name: z.string().min(3, { message: "Must be at least 3 characters" }),
        email: z.string().email({ message: "Must be an email" }),
        password: z
            .string()
            .min(3, { message: "Must be at least 3 characters" }),
        password_confirmation: z
            .string()
            .min(3, { message: "Must be at least 3 characters" }),
    })
    .refine((data) => data.password === data.password_confirmation, {
        message: "Password does not match",
        path: ["password_confirmation"],
    });

export default function RegisterForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            password_confirmation: "",
        },
        mode: "onBlur",
    });

    function toastSuccess() {
        toast.add({
            type: "success",
            title: "Account successfully created! ",
            description: "You are now logged in.",
            priority: "high",
        });
    }

    function onSubmit(data: z.infer<typeof formSchema>) {
        router.post(AuthController.store(), data, {
            onSuccess: () => toastSuccess(),
            onError: (errors) => {
                if (errors.email) {
                    form.setError("email", {
                        type: "server",
                        message: errors.email as any,
                    });
                }
            },
        });
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-3">
                {/* Name */}
                <Controller
                    name="name"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="name">Name</FieldLabel>
                            <Input
                                {...field}
                                aria-invalid={fieldState.invalid}
                                id="name"
                                autoComplete="off"
                            />
                            {fieldState.invalid && (
                                <FieldError
                                    className="text-xs"
                                    errors={[fieldState.error]}
                                />
                            )}
                        </Field>
                    )}
                />

                {/* Email */}
                <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <Input
                                {...field}
                                aria-invalid={fieldState.invalid}
                                id="email"
                                autoComplete="off"
                            />
                            {fieldState.invalid && (
                                <FieldError
                                    className="text-xs"
                                    errors={[fieldState.error]}
                                />
                            )}
                        </Field>
                    )}
                />

                {/* Password */}
                <Controller
                    name="password"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <Input
                                {...field}
                                aria-invalid={fieldState.invalid}
                                type="password"
                                id="password"
                                autoComplete="off"
                            />
                            {fieldState.invalid && (
                                <FieldError
                                    className="text-xs"
                                    errors={[fieldState.error]}
                                />
                            )}
                        </Field>
                    )}
                />

                {/* Password Confirmation */}
                <Controller
                    name="password_confirmation"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="password_confirmation">
                                Password Confirmation
                            </FieldLabel>
                            <Input
                                {...field}
                                aria-invalid={fieldState.invalid}
                                type="password"
                                id="password_confirmation"
                                autoComplete="off"
                            />
                            {fieldState.invalid && (
                                <FieldError
                                    className="text-xs"
                                    errors={[fieldState.error]}
                                />
                            )}
                        </Field>
                    )}
                />
            </CardContent>

            <CardFooter className="mt-3">
                <Button type="submit" className="w-full">
                    Register
                </Button>
            </CardFooter>
        </form>
    );
}

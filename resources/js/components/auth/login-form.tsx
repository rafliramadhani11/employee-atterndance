import AuthController from "@/actions/App/Http/Controllers/AuthController";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "@inertiajs/core";
import { usePage } from "@inertiajs/react";
import { AlertCircleIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { Alert, AlertTitle } from "../ui/alert";
import { Button } from "../ui/button";
import { CardContent, CardFooter } from "../ui/card";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { toast } from "../ui/toast";

const formSchema = z.object({
    email: z.string().email({ message: "Must be an email" }),
    password: z.string().min(3, { message: "At least 3 characters" }),
});

export default function LoginForm() {
    const { errors } = usePage().props;

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onBlur",
    });

    const toastSuccess = () =>
        toast.add({
            type: "success",
            title: "User created succesfully.",
            priority: "high",
        });

    const toastError = (errors: any) => {
        toast.add({
            type: "error",
            title: "User could not be created.",
            priority: "high",
        });
    };

    function onSubmit(data: z.infer<typeof formSchema>) {
        router.post(AuthController.login(), data, {
            onSuccess: () => toastSuccess(),
            // onError: (errors) => toastError(errors),
        });
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-3">
                {errors.email && (
                    <Alert variant="destructive">
                        <AlertCircleIcon />
                        <AlertTitle>{errors.email}</AlertTitle>
                    </Alert>
                )}

                {/* Email */}
                <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel>Email</FieldLabel>
                            <Input
                                {...field}
                                aria-invalid={fieldState.invalid}
                                id="email"
                                autoComplete="on"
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
                        <Field>
                            <FieldLabel>Password</FieldLabel>
                            <Input
                                {...field}
                                aria-invalid={fieldState.invalid}
                                id="password"
                                autoComplete="on"
                                type="password"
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
                    Login
                </Button>
            </CardFooter>
        </form>
    );
}

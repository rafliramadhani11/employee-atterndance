import LoginForm from "@/components/auth/login-form";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import AuthLayout from "@/layouts/auth-layout";
import { register } from "@/routes";
import { Link } from "@inertiajs/react";

export default function Login() {
    return (
        <AuthLayout>
            <Card>
                <CardHeader>
                    <CardTitle>Login</CardTitle>
                    <CardDescription>Login ur account below</CardDescription>
                    <CardAction>
                        <Link href={register()}>
                            <Button variant="link">Register</Button>
                        </Link>
                    </CardAction>
                </CardHeader>

                <LoginForm />
            </Card>
        </AuthLayout>
    );
}

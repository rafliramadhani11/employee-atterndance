import RegisterForm from "@/components/auth/register-form";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
} from "@/components/ui/card";
import AuthLayout from "@/layouts/auth-layout";
import { login } from "@/routes";
import { Link } from "@inertiajs/react";

export default function Register() {
    return (
        <AuthLayout>
            <Card>
                <CardHeader>
                    <CardTitle>Register</CardTitle>
                    <CardDescription>Register ur account below</CardDescription>
                    <CardAction>
                        <Link href={login()}>
                            <Button variant="link">Login</Button>
                        </Link>
                    </CardAction>
                </CardHeader>

                <RegisterForm />
            </Card>
        </AuthLayout>
    );
}

import AuthLayoutTemplate from "@/layouts/auth/auth-simple-layout";
import { Toaster } from "@/components/ui/toast";

export default function AuthLayout({
    title = "Laravel",
    description = "",
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <AuthLayoutTemplate title={title} description={description}>
            {children}
            <Toaster />
        </AuthLayoutTemplate>
    );
}

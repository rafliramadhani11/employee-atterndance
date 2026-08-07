import { createInertiaApp, type ResolvedComponent } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import AppLayout from "./layouts/app-layout";
import AuthLayout from "./layouts/auth-layout";
import { initializeTheme } from "./hooks/use-apperance";
import { TooltipProvider } from "./components/ui/tooltip";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

createInertiaApp({
    strictMode: true,

    title: (title) => (title ? `${title} - ${appName}` : appName),

    layout: (name) => {
        switch (true) {
            case name === "welcome":
                return null;
            case name.startsWith("auth/"):
                return AuthLayout;
            case name.startsWith("app/"):
                return AppLayout;
        }
    },

    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob<ResolvedComponent>("./pages/**/*.tsx"),
        ) as Promise<ResolvedComponent>,

    progress: {
        color: "oklch(0.555 0.163 48.998)",
    },
});

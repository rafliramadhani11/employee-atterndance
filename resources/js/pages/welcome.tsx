import { Head, Link } from "@inertiajs/react";
import DarkModeToggle from "@/components/dark-mode-toggle";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toast";

export default function Welcome() {
    return (
        <ThemeProvider>
            <Head title="Welcome" />

            <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
                <section className="relative overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,color-mix(in_oklab,var(--color-primary)_12%,transparent)_0%,transparent_32%)] dark:bg-[radial-gradient(circle_at_top_left,color-mix(in_oklab,var(--color-primary)_18%,transparent)_0%,transparent_34%)]" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(circle_at_bottom_right,color-mix(in_oklab,var(--color-sidebar-primary)_10%,transparent)_0%,transparent_42%)] opacity-80 dark:opacity-100" />

                    <div className="absolute right-6 top-6 z-20 sm:right-8 sm:top-8">
                        <div className="rounded-full border border-border bg-background/80 p-1 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/70 dark:bg-background/60 dark:shadow-black/20">
                            <DarkModeToggle />
                        </div>
                    </div>

                    <div className="relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,420px)] lg:px-10">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase shadow-sm backdrop-blur dark:bg-card/60">
                                <span className="h-2 w-2 rounded-full bg-primary" />
                                Employee Attendance
                            </div>

                            <h1 className="mt-6 max-w-[10ch] text-5xl leading-none font-semibold tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl">
                                Track attendance with a{" "}
                                <span className="text-primary">clean</span> and
                                modern experience.
                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                                A simple landing section for your app with clear
                                hierarchy, warm brand accents, and direct entry
                                points for new and returning users.
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href="/register"
                                    className="inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_16px_32px_color-mix(in_oklab,var(--color-primary)_22%,transparent)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_color-mix(in_oklab,var(--color-primary)_28%,transparent)]"
                                >
                                    Register
                                </Link>

                                <Link
                                    href="/login"
                                    className="inline-flex h-12 items-center justify-center rounded-2xl border border-border bg-background/80 px-6 text-sm font-semibold text-foreground transition duration-200 hover:bg-accent hover:text-accent-foreground dark:bg-card/40"
                                >
                                    Login
                                </Link>
                            </div>

                            <p className="mt-5 text-sm text-muted-foreground">
                                Built for teams that want a fast and
                                professional attendance workflow.
                            </p>
                        </div>

                        <div className="rounded-[28px] border border-border/80 bg-card/90 p-4 shadow-[0_24px_64px_rgba(15,23,42,0.08)] backdrop-blur transition-colors duration-300 dark:bg-card/70 dark:shadow-[0_24px_64px_rgba(0,0,0,0.32)]">
                            <div className="rounded-3xl border border-border bg-background/90 p-4 transition-colors duration-300 sm:p-5 dark:bg-background/70">
                                <div className="mb-6 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground">
                                            EA
                                        </div>
                                        <div className="text-sm font-semibold tracking-tight">
                                            Employee Attendance
                                        </div>
                                    </div>

                                    <div className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary dark:bg-primary/15">
                                        Live
                                    </div>
                                </div>

                                <div className="rounded-3xl border border-border bg-secondary/30 p-5 transition-colors duration-300 dark:bg-secondary/40">
                                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                                        Today’s Overview
                                    </h2>

                                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                        Monitor check-ins, late arrivals, and
                                        employee activity from one simple
                                        dashboard.
                                    </p>

                                    <div className="mt-5 space-y-3">
                                        <div className="flex items-center justify-between rounded-2xl border border-border bg-background/90 px-4 py-3 transition-colors duration-300 dark:bg-background/60">
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">
                                                    Checked In
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    182 employees
                                                </p>
                                            </div>
                                            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15">
                                                84%
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between rounded-2xl border border-border bg-background/90 px-4 py-3 transition-colors duration-300 dark:bg-background/60">
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">
                                                    On Time
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Strong morning attendance
                                                </p>
                                            </div>
                                            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15">
                                                76%
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between rounded-2xl border border-border bg-background/90 px-4 py-3 transition-colors duration-300 dark:bg-background/60">
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">
                                                    Remote Staff
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Flexible work visibility
                                                </p>
                                            </div>
                                            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15">
                                                38%
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Toaster />
        </ThemeProvider>
    );
}

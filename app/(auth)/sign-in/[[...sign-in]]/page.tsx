import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <div className="auth-bg flex items-center justify-center min-h-screen px-4">
            {/* Decorative blobs */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 overflow-hidden"
            >
                <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-indigo-600/20 blur-[120px]" />
                <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-purple-600/20 blur-[120px]" />
            </div>

            <div className="relative z-10 w-full flex flex-col items-center gap-8 animate-slide-up">
                {/* Brand mark */}
                <div className="text-center">
                    <h1 className="text-4xl font-bold gradient-text mb-2">ChatSync</h1>
                    <p className="text-slate-400 text-sm">
                        Sign in to continue to your workspace
                    </p>
                </div>

                {/* Clerk SignIn component — Clerk handles all the UI & logic */}
                <SignIn
                    appearance={{
                        elements: {
                            rootBox: "w-full max-w-md",
                            card: "glass-card rounded-2xl shadow-2xl shadow-indigo-950/50",
                            headerTitle: "text-white font-semibold",
                            headerSubtitle: "text-slate-400",
                            socialButtonsBlockButton:
                                "bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-colors",
                            dividerLine: "bg-slate-700",
                            dividerText: "text-slate-500",
                            formFieldLabel: "text-slate-300 text-sm",
                            formFieldInput:
                                "bg-slate-800/60 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500/20",
                            formButtonPrimary:
                                "bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all duration-200 shadow-lg shadow-indigo-600/30",
                            footerActionLink: "text-indigo-400 hover:text-indigo-300",
                            identityPreviewText: "text-slate-300",
                            identityPreviewEditButton: "text-indigo-400",
                        },
                    }}
                />
            </div>
        </div>
    );
}

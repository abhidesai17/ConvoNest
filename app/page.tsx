import { SignOutButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { UserSync } from "@/components/UserSync";
import { UserProfile } from "@/components/UserProfile";
import { UserList } from "@/components/UserList";

/**
 * Root page — protected by middleware + server-side auth check.
 *
 * Layout: fixed sidebar (UserList) | flexible main content area.
 * The sidebar contains branding, search, and the user list.
 * The main area will house the chat panel in Feature 3.
 */
export default async function HomePage() {
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    return (
        <>
            {/* Headless component: syncs Clerk user → Convex on every login */}
            <UserSync />

            <div className="flex h-screen bg-slate-950 overflow-hidden">

                {/* ── LEFT SIDEBAR ───────────────────────────────────────────── */}
                <aside className="w-80 shrink-0 flex flex-col border-r border-slate-800/80 bg-slate-950">

                    {/* User list fills remaining height */}
                    <div className="flex-1 overflow-hidden flex flex-col">
                        <UserList />
                    </div>

                    {/* ── Sidebar footer: logged-in user + sign out ─────────── */}
                    <div className="shrink-0 border-t border-slate-800/80 px-4 py-3 bg-slate-900/50">
                        <div className="flex items-center justify-between gap-3">
                            <UserProfile />

                            <SignOutButton>
                                <button
                                    id="sign-out-btn"
                                    title="Sign out"
                                    aria-label="Sign out"
                                    className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-white
                                               hover:bg-slate-800 border border-transparent hover:border-slate-700
                                               transition-all duration-200 cursor-pointer"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        className="w-4 h-4"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M3 4.25A2.25 2.25 0 0 1 5.25 2h5.5A2.25 2.25 0 0 1 13 4.25v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 0-.75-.75h-5.5a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 1 1.5 0v2A2.25 2.25 0 0 1 10.75 18h-5.5A2.25 2.25 0 0 1 3 15.75V4.25Z"
                                            clipRule="evenodd"
                                        />
                                        <path
                                            fillRule="evenodd"
                                            d="M19 10a.75.75 0 0 0-.75-.75H8.704l1.048-1.083a.75.75 0 1 0-1.004-1.114l-2.5 2.5a.75.75 0 0 0 0 1.114l2.5 2.5a.75.75 0 1 0 1.004-1.114l-1.048-1.083h9.546A.75.75 0 0 0 19 10Z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            </SignOutButton>
                        </div>
                    </div>
                </aside>

                {/* ── MAIN CONTENT AREA ──────────────────────────────────────── */}
                <main className="flex-1 flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden">

                    {/* Background glow */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-600/5 blur-[120px]" />
                    </div>

                    {/* Placeholder content — replaced by chat panel in Feature 3 */}
                    <div className="relative text-center px-8 max-w-sm animate-fade-in">
                        <div
                            className="w-16 h-16 mx-auto mb-5 rounded-2xl
                                       bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500
                                       flex items-center justify-center
                                       shadow-xl shadow-indigo-600/30 animate-pulse-slow"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-8 h-8 text-white"
                                aria-hidden="true"
                            >
                                <path d="M4.913 2.658c2.075-.27 4.19-.408 6.337-.408 2.147 0 4.262.139 6.337.408 1.922.25 3.291 1.861 3.405 3.727a4.403 4.403 0 0 0-1.032-.211 50.89 50.89 0 0 0-8.42 0c-2.358.196-4.04 2.19-4.04 4.434v4.286a4.47 4.47 0 0 0 2.433 3.984L7.28 21.53A.75.75 0 0 1 6 21v-4.03a48.527 48.527 0 0 1-1.087-.128C2.905 16.58 1.5 14.833 1.5 12.862V6.638c0-1.97 1.405-3.718 3.413-3.979Z" />
                                <path d="M15.75 7.5c-1.376 0-2.739.057-4.086.169C10.124 7.797 9 9.103 9 10.609v4.285c0 1.507 1.128 2.814 2.67 2.94 1.243.102 2.5.157 3.768.165l2.782 2.781a.75.75 0 0 0 1.28-.53v-2.39l.33-.026c1.542-.125 2.67-1.433 2.67-2.94v-4.286c0-1.505-1.125-2.811-2.664-2.94A49.392 49.392 0 0 0 15.75 7.5Z" />
                            </svg>
                        </div>

                        <h2 className="text-xl font-semibold text-white mb-2">
                            Select a person to chat
                        </h2>
                        <p className="text-sm text-slate-500 leading-relaxed">
                            Pick someone from the sidebar to start a
                            conversation. Messaging is coming in the next
                            feature.
                        </p>
                    </div>
                </main>
            </div>
        </>
    );
}

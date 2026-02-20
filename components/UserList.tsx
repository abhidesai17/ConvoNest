"use client";

import { useState } from "react";
import Image from "next/image";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";

// ─── Skeleton loader ────────────────────────────────────────────────────────

function UserRowSkeleton() {
    return (
        <div className="flex items-center gap-3 px-4 py-3 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-slate-800 shrink-0" />
            <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-32 rounded bg-slate-800" />
                <div className="h-3 w-20 rounded bg-slate-800/70" />
            </div>
            <div className="w-2 h-2 rounded-full bg-slate-800 shrink-0" />
        </div>
    );
}

// ─── Individual user row ─────────────────────────────────────────────────────

interface UserRowProps {
    user: Doc<"users">;
    onClick: (userId: string) => void;
}

function UserRow({ user, onClick }: UserRowProps) {
    return (
        <button
            type="button"
            onClick={() => onClick(user._id)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl
                       hover:bg-slate-800/70 active:bg-slate-800
                       border border-transparent hover:border-slate-700/60
                       transition-all duration-150 group text-left"
        >
            {/* Avatar */}
            <div className="relative shrink-0">
                {user.image ? (
                    <Image
                        src={user.image}
                        alt={`${user.name}'s avatar`}
                        width={40}
                        height={40}
                        className="rounded-full object-cover ring-2 ring-slate-700 group-hover:ring-indigo-500/50 transition-all duration-150"
                    />
                ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm ring-2 ring-slate-700 group-hover:ring-indigo-500/50 transition-all duration-150">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                )}
            </div>

            {/* Name */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 group-hover:text-white truncate transition-colors duration-150">
                    {user.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                    {user.isOnline ? "Online" : "Offline"}
                </p>
            </div>

            {/* Online indicator */}
            <span
                aria-label={user.isOnline ? "Online" : "Offline"}
                className={`shrink-0 w-2 h-2 rounded-full transition-colors duration-300 ${user.isOnline
                        ? "bg-green-500 shadow-[0_0_6px_1px_rgba(34,197,94,0.5)]"
                        : "bg-slate-600"
                    }`}
            />
        </button>
    );
}

// ─── Empty / no-results states ───────────────────────────────────────────────

interface EmptyStateProps {
    isSearch: boolean;
}

function EmptyState({ isSearch }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
            <div className="w-14 h-14 mb-4 rounded-2xl bg-slate-800 flex items-center justify-center">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-7 h-7 text-slate-500"
                    aria-hidden="true"
                >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            </div>
            <p className="text-sm font-medium text-slate-400">
                {isSearch ? "No matching users." : "No users found."}
            </p>
            {isSearch && (
                <p className="text-xs text-slate-600 mt-1">
                    Try a different name
                </p>
            )}
        </div>
    );
}

// ─── Main UserList component ──────────────────────────────────────────────────

export function UserList() {
    const [search, setSearch] = useState("");

    const allUsers = useQuery(api.users.getAllUsers);
    const currentUser = useQuery(api.users.getCurrentUser);

    // Loading state — either query is still pending
    const isLoading = allUsers === undefined || currentUser === undefined;

    // Filter out the logged-in user, then apply search
    const visibleUsers: Doc<"users">[] = isLoading
        ? []
        : allUsers.filter((user) => {
            if (currentUser !== null && user._id === currentUser._id) {
                return false;
            }
            if (search.trim() === "") return true;
            return user.name
                .toLowerCase()
                .includes(search.trim().toLowerCase());
        });

    const hasNoUsers =
        !isLoading &&
        allUsers.filter(
            (u) => currentUser === null || u._id !== currentUser._id
        ).length === 0;

    const hasNoResults =
        !isLoading && !hasNoUsers && visibleUsers.length === 0;

    function handleUserClick(userId: string) {
        console.log("Start conversation with", userId);
    }

    return (
        <div className="flex flex-col h-full">
            {/* ── Brand Header ─────────────────────────────────────────────── */}
            <div className="px-6 pt-8 pb-6 text-center border-b border-slate-800/80">
                <div className="inline-flex items-center gap-2 mb-3">
                    {/* Logo mark */}
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-600/30">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-5 h-5 text-white"
                            aria-hidden="true"
                        >
                            <path d="M4.913 2.658c2.075-.27 4.19-.408 6.337-.408 2.147 0 4.262.139 6.337.408 1.922.25 3.291 1.861 3.405 3.727a4.403 4.403 0 0 0-1.032-.211 50.89 50.89 0 0 0-8.42 0c-2.358.196-4.04 2.19-4.04 4.434v4.286a4.47 4.47 0 0 0 2.433 3.984L7.28 21.53A.75.75 0 0 1 6 21v-4.03a48.527 48.527 0 0 1-1.087-.128C2.905 16.58 1.5 14.833 1.5 12.862V6.638c0-1.97 1.405-3.718 3.413-3.979Z" />
                            <path d="M15.75 7.5c-1.376 0-2.739.057-4.086.169C10.124 7.797 9 9.103 9 10.609v4.285c0 1.507 1.128 2.814 2.67 2.94 1.243.102 2.5.157 3.768.165l2.782 2.781a.75.75 0 0 0 1.28-.53v-2.39l.33-.026c1.542-.125 2.67-1.433 2.67-2.94v-4.286c0-1.505-1.125-2.811-2.664-2.94A49.392 49.392 0 0 0 15.75 7.5Z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        ConvoNest
                    </h1>
                </div>
                <p className="text-xs text-slate-500 tracking-wide font-medium uppercase">
                    Connect Instantly.
                </p>
            </div>

            {/* ── Search Input ──────────────────────────────────────────────── */}
            <div className="px-4 py-3 border-b border-slate-800/80">
                <div className="relative">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
                        aria-hidden="true"
                    >
                        <path
                            fillRule="evenodd"
                            d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                            clipRule="evenodd"
                        />
                    </svg>
                    <input
                        id="user-search-input"
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search people…"
                        autoComplete="off"
                        className="w-full bg-slate-800/60 border border-slate-700/60 rounded-lg
                                   pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500
                                   focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/60
                                   transition-all duration-200"
                    />
                    {search.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="w-4 h-4"
                                aria-hidden="true"
                            >
                                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* ── User List ─────────────────────────────────────────────────── */}
            <div className="flex-1 overflow-y-auto px-2 py-2">
                {/* Loading skeletons */}
                {isLoading && (
                    <div className="space-y-1">
                        {[...Array(5)].map((_, i) => (
                            <UserRowSkeleton key={i} />
                        ))}
                    </div>
                )}

                {/* User rows */}
                {!isLoading && !hasNoUsers && !hasNoResults && (
                    <div className="space-y-0.5">
                        {visibleUsers.map((user) => (
                            <UserRow
                                key={user._id}
                                user={user}
                                onClick={handleUserClick}
                            />
                        ))}
                    </div>
                )}

                {/* Empty states */}
                {!isLoading && hasNoUsers && <EmptyState isSearch={false} />}
                {!isLoading && hasNoResults && <EmptyState isSearch={true} />}
            </div>

            {/* ── Footer count ─────────────────────────────────────────────── */}
            {!isLoading && !hasNoUsers && (
                <div className="px-4 py-2.5 border-t border-slate-800/80">
                    <p className="text-xs text-slate-600 text-center">
                        {visibleUsers.length}{" "}
                        {visibleUsers.length === 1 ? "person" : "people"}
                        {search.trim() ? " found" : " available"}
                    </p>
                </div>
            )}
        </div>
    );
}

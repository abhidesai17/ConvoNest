"use client";

import Image from "next/image";
import { useUser, SignOutButton } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

/**
 * Displays the authenticated user's avatar, name, email, and online status.
 * Data is sourced from Convex (ground truth) with Clerk info as fallback
 * for the loading state.
 */
export function UserProfile() {
    const { user: clerkUser } = useUser();
    const convexUser = useQuery(api.users.getCurrentUser);

    // Use Convex data once available; fall back to Clerk during first load
    const name = convexUser?.name ?? clerkUser?.fullName ?? "Loading…";
    const email =
        convexUser?.email ??
        clerkUser?.primaryEmailAddress?.emailAddress ??
        "";
    const image = convexUser?.image ?? clerkUser?.imageUrl ?? "";
    const isOnline = convexUser?.isOnline ?? false;

    return (
        <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="relative shrink-0">
                {image ? (
                    <Image
                        src={image}
                        alt={`${name}'s avatar`}
                        width={44}
                        height={44}
                        className="rounded-full ring-2 ring-indigo-500/60 object-cover"
                    />
                ) : (
                    <div className="w-11 h-11 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold text-lg ring-2 ring-indigo-500/60">
                        {name.charAt(0).toUpperCase()}
                    </div>
                )}
                {/* Online indicator */}
                <span
                    aria-label={isOnline ? "Online" : "Offline"}
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-900 ${isOnline ? "bg-emerald-400" : "bg-slate-500"
                        }`}
                />
            </div>

            {/* Name & email */}
            <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{name}</p>
                <p className="text-xs text-slate-400 truncate">{email}</p>
            </div>
        </div>
    );
}

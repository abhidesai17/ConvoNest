"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

/**
 * UserSync is a headless component (renders nothing).
 *
 * Its sole job: whenever Clerk has a signed-in user (or that user's
 * profile changes), call the Convex `upsertUser` mutation to keep the
 * Convex database in sync.
 *
 * Why a separate component instead of doing this in layout.tsx?
 * - layout.tsx is a Server Component; hooks can only run in Client Components.
 * - Keeping sync logic here keeps layout.tsx clean.
 */
export function UserSync() {
    const { user, isLoaded } = useUser();
    const upsertUser = useMutation(api.users.upsertUser);

    useEffect(() => {
        // Wait until Clerk has finished loading the user session
        if (!isLoaded || !user) return;

        const primaryEmail = user.primaryEmailAddress?.emailAddress ?? "";
        const fullName =
            user.fullName ?? user.firstName ?? user.username ?? "Anonymous";

        upsertUser({
            clerkId: user.id,
            name: fullName,
            email: primaryEmail,
            image: user.imageUrl,
        }).catch((err: unknown) => {
            console.error("[UserSync] Failed to upsert user:", err);
        });
    }, [isLoaded, user, upsertUser]);

    // Intentionally renders nothing
    return null;
}

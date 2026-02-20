"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import { type ReactNode } from "react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

if (!convexUrl) {
    throw new Error(
        "NEXT_PUBLIC_CONVEX_URL is not set. Please add it to your .env.local file."
    );
}

const convex = new ConvexReactClient(convexUrl);

interface ProvidersProps {
    children: ReactNode;
}

/**
 * Providers wraps the entire app.
 *
 * Order matters:
 *  1. ClerkProvider  → makes Clerk auth context available
 *  2. ConvexProviderWithClerk → uses Clerk's getToken() to pass a JWT to
 *     Convex on every request, so Convex knows who the user is.
 */
export function Providers({ children }: ProvidersProps) {
    return (
        <ClerkProvider>
            <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
                {children}
            </ConvexProviderWithClerk>
        </ClerkProvider>
    );
}

import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Upsert a user in the database.
 *
 * Called after Clerk authenticates a user. The pattern is:
 *  - Look up by clerkId (indexed for O(log n) performance)
 *  - If found → patch the existing record
 *  - If not found → insert a new record
 *
 * Always sets isOnline = true and updates lastSeen to now.
 */
export const upsertUser = mutation({
    args: {
        clerkId: v.string(),
        name: v.string(),
        email: v.string(),
        image: v.string(),
    },
    handler: async (ctx, args) => {
        const existingUser = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
            .unique();

        if (existingUser !== null) {
            // User already exists → update in place
            await ctx.db.patch(existingUser._id, {
                name: args.name,
                email: args.email,
                image: args.image,
                isOnline: true,
                lastSeen: Date.now(),
            });
            return existingUser._id;
        }

        // First time → create new record
        const userId = await ctx.db.insert("users", {
            clerkId: args.clerkId,
            name: args.name,
            email: args.email,
            image: args.image,
            isOnline: true,
            lastSeen: Date.now(),
        });

        return userId;
    },
});

/**
 * Get the currently authenticated user from the Convex database.
 *
 * Returns null if:
 *  - The request is unauthenticated
 *  - The user has not yet been upserted (e.g. first load race condition)
 */
export const getCurrentUser = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();

        if (identity === null) {
            return null;
        }

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();

        return user;
    },
});

/**
 * Get all users in the database, sorted by name ascending.
 *
 * The current user exclusion is intentionally done client-side in UserList
 * so we avoid an extra round-trip argument and keep this query simple and
 * reusable across future features.
 */
export const getAllUsers = query({
    args: {},
    handler: async (ctx) => {
        const users = await ctx.db.query("users").collect();

        // Sort by name ascending (case-insensitive)
        return users.sort((a, b) =>
            a.name.toLowerCase().localeCompare(b.name.toLowerCase())
        );
    },
});

import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// List all categories
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("categories").collect();
  },
});

// Create a category
export const create = mutation({
  args: {
    name: v.string(),
    slug: v.string(),
    image: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("categories")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (existing) {
      return existing._id;
    }

    return await ctx.db.insert("categories", args);
  },
});

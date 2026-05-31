import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// List all products with optional filters
export const list = query({
  args: {
    category: v.optional(v.string()),
    featured: v.optional(v.boolean()),
    newArrival: v.optional(v.boolean()),
    bestSeller: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    let products = await ctx.db.query("products").collect();

    if (args.category) {
      products = products.filter((p) => p.category === args.category);
    }
    if (args.featured !== undefined) {
      products = products.filter((p) => p.featured === args.featured);
    }
    if (args.newArrival !== undefined) {
      products = products.filter((p) => p.newArrival === args.newArrival);
    }
    if (args.bestSeller !== undefined) {
      products = products.filter((p) => p.bestSeller === args.bestSeller);
    }

    return products;
  },
});

// Get a single product by slug
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("products")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

// Get product details for a list of IDs (cart)
export const getByIds = query({
  args: { ids: v.array(v.string()) },
  handler: async (ctx, args) => {
    const products = [];
    for (const id of args.ids) {
      try {
        const docId = ctx.db.normalizeId("products", id);
        if (docId) {
          const product = await ctx.db.get(docId);
          if (product) products.push(product);
        }
      } catch (e) {
        // ignore invalid IDs
      }
    }
    return products;
  },
});

// Add a product (Admin only - simplified for now)
export const create = mutation({
  args: {
    name: v.string(),
    slug: v.string(),
    description: v.string(),
    price: v.number(),
    category: v.string(),
    images: v.array(v.string()),
    material: v.string(),
    stone: v.string(),
    weight: v.string(),
    dimensions: v.string(),
    featured: v.boolean(),
    newArrival: v.boolean(),
    bestSeller: v.boolean(),
    stock: v.number(),
    threeModelType: v.optional(v.string()),
    threeModelConfig: v.optional(
      v.object({
        metalColor: v.string(),
        stoneColor: v.string(),
        scale: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("products")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (existing) {
      throw new Error(`Product with slug ${args.slug} already exists`);
    }

    const productId = await ctx.db.insert("products", args);
    return productId;
  },
});

// Update an existing product
export const update = mutation({
  args: {
    id: v.id("products"),
    name: v.string(),
    slug: v.string(),
    description: v.string(),
    price: v.number(),
    category: v.string(),
    images: v.array(v.string()),
    material: v.string(),
    stone: v.string(),
    weight: v.string(),
    dimensions: v.string(),
    featured: v.boolean(),
    newArrival: v.boolean(),
    bestSeller: v.boolean(),
    stock: v.number(),
    threeModelType: v.optional(v.string()),
    threeModelConfig: v.optional(
      v.object({
        metalColor: v.string(),
        stoneColor: v.string(),
        scale: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const { id, ...data } = args;
    await ctx.db.patch(id, data);
    return id;
  },
});

// Delete a product
export const deleteProduct = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return args.id;
  },
});

// File upload URL generator (Convex files storage)
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// List all orders (Admin only)
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("orders").order("desc").collect();
  },
});

// Get a single order by order number
export const getByOrderNumber = query({
  args: { orderNumber: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("orders")
      .withIndex("by_orderNumber", (q) => q.eq("orderNumber", args.orderNumber))
      .unique();
  },
});

// Save a new order (called right before WhatsApp redirect)
export const create = mutation({
  args: {
    orderNumber: v.string(),
    customerName: v.string(),
    customerPhone: v.string(),
    customerEmail: v.string(),
    deliveryAddress: v.string(),
    items: v.array(
      v.object({
        productId: v.id("products"),
        name: v.string(),
        price: v.number(),
        quantity: v.number(),
        image: v.string(),
      })
    ),
    total: v.number(),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const orderId = await ctx.db.insert("orders", {
      ...args,
      createdAt: Date.now(),
    });
    return orderId;
  },
});

// Update order status (Admin only)
export const updateStatus = mutation({
  args: {
    id: v.id("orders"),
    status: v.string(), // 'pending', 'paid', 'shipped', 'cancelled'
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
    return args.id;
  },
});

// List orders by customer phone number
export const listByPhone = query({
  args: { customerPhone: v.string() },
  handler: async (ctx, args) => {
    if (!args.customerPhone) return [];
    return await ctx.db
      .query("orders")
      .filter((q) => q.eq(q.field("customerPhone"), args.customerPhone))
      .collect();
  },
});

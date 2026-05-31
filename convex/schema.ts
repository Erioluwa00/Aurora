import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  products: defineTable({
    name: v.string(),
    slug: v.string(),
    description: v.string(),
    price: v.number(),
    category: v.string(),
    images: v.array(v.string()), // Convex storage IDs or image URLs
    material: v.string(), // e.g. "18k Yellow Gold", "Platinum"
    stone: v.string(), // e.g. "0.5ct Round Brilliant Diamond", "None"
    weight: v.string(), // e.g. "4.5g"
    dimensions: v.string(), // e.g. "Width: 2mm"
    featured: v.boolean(),
    newArrival: v.boolean(),
    bestSeller: v.boolean(),
    stock: v.number(),
    threeModelType: v.optional(v.string()), // e.g. 'ring', 'necklace', 'earring' (for Three.js generation)
    threeModelConfig: v.optional(
      v.object({
        metalColor: v.string(), // hex value
        stoneColor: v.string(), // hex value
        scale: v.number(),
      })
    ),
  })
    .index("by_slug", ["slug"])
    .index("by_category", ["category"]),

  categories: defineTable({
    name: v.string(),
    slug: v.string(),
    image: v.string(), // storage ID or image URL
  }).index("by_slug", ["slug"]),

  orders: defineTable({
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
    status: v.string(), // 'pending', 'paid', 'shipped', 'cancelled'
    createdAt: v.number(),
  }).index("by_orderNumber", ["orderNumber"]),
});

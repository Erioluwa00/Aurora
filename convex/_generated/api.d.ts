import { anyApi, ApiFromModules } from "convex/server";
import type * as categories from "../categories.js";
import type * as orders from "../orders.js";
import type * as products from "../products.js";

declare const fullApi: ApiFromModules<{
  categories: typeof categories;
  orders: typeof orders;
  products: typeof products;
}>;
export declare const api: typeof fullApi;
export default api;

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import "./index.css";
import App from "./App.tsx";

// Retrieve Convex URL from environment variables
const convexUrl = import.meta.env.VITE_CONVEX_URL;

if (!convexUrl) {
  console.warn(
    "Warning: VITE_CONVEX_URL is not set. The app will run in Demo/Mock Mode. Run `npx convex dev` to initialize a backend."
  );
}

// Instantiate the Convex Client, using a mock URL if not configured
const convex = new ConvexReactClient(convexUrl || "https://mock-convex-aurora.convex.cloud");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConvexProvider client={convex}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ConvexProvider>
  </StrictMode>
);

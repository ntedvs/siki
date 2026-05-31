import { httpRouter } from "convex/server"
import { registerStaticRoutes } from "@convex-dev/static-hosting"
import { components } from "./_generated/api"

const http = httpRouter()

// Serve the built Vite app from Convex storage at "/", with SPA fallback to
// index.html so client-side routes like /wiki/Earth resolve correctly.
registerStaticRoutes(http, components.selfHosting)

export default http

import { components } from "./_generated/api"
import {
  exposeUploadApi,
  exposeDeploymentQuery,
} from "@convex-dev/static-hosting"

// INTERNAL upload functions — only callable via authenticated `convex run`
// (used by the static-hosting CLI), never from the public internet.
export const {
  generateUploadUrl,
  generateUploadUrls,
  recordAsset,
  recordAssets,
  gcOldAssets,
  listAssets,
} = exposeUploadApi(components.selfHosting)

// Public query so the client can detect when a new deployment is live.
export const { getCurrentDeployment } = exposeDeploymentQuery(
  components.selfHosting,
)

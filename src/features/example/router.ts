import type { Route } from "@/global/type"
import { lazy } from "react"

export const exampleRoutes: Route[] = [
  {
    key: "example",
    path: "/example",
    component: lazy(() => import("@/features/example/views")),
    public: false
  }
]

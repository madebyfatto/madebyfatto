import type { Division } from "./content"

export type Route = "home" | "apps" | Division | "about"

export const paths: Record<Route, string> = {
  home: "/",
  apps: "/apps",
  web: "/web",
  tools: "/tools",
  motion: "/motion",
  labs: "/labs",
  about: "/sobre",
}

export const navRoutes: Route[] = ["home", "apps", "web", "tools", "motion", "labs", "about"]

export function getRoute(): Route {
  // Links to the previous one-page site used these anchors.
  if (window.location.hash === "#produtos") return "apps"
  if (window.location.hash === "#visao") return "about"

  const path = window.location.pathname.replace(/\/+$/, "") || "/"
  return (Object.keys(paths) as Route[]).find((route) => paths[route] === path) ?? "home"
}

export function routeLabel(route: Route, aboutLabel: string, homeLabel = "Home") {
  if (route === "home") return homeLabel
  if (route === "about") return aboutLabel
  return route.charAt(0).toUpperCase() + route.slice(1)
}

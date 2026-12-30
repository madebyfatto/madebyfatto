import type { AnchorHTMLAttributes, MouseEvent } from "react"
import { paths, type Route } from "../router"
import { useSite } from "../site"

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: Route; hash?: string }

export default function RouteLink({ to, hash = "", onClick, ...props }: Props) {
  const { route, navigate } = useSite()

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to, hash)
  }

  return <a href={paths[to] + hash} aria-current={route === to ? "page" : undefined} onClick={handleClick} {...props} />
}

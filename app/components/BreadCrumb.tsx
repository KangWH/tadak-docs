import Link from "next/link"
import { ReactNode } from "react"

interface BreadCrumbItem {
  title: ReactNode | string
  href?: string
}

interface BreadCrumbProps {
  items: BreadCrumbItem[]
}

export default function BreadCrumb(props: BreadCrumbProps) {
  return (
    <nav className="text-sm text-gray-500 dark:text-zinc-400">
      <ol className="flex flex-row gap-x-2 [&>li+li]:before:content-['›'] [&>li+li]:before:mr-2">
        {props.items.map((item, index) => (
          (index + 1 === props.items.length ? (
            <li key={index} aria-current="page">{item.title}</li>
          ) : (
            <li key={index}>
              {item.href ? <Link href={item.href}>{item.title}</Link> : item.title}
            </li>
          ))
        ))}
      </ol>
    </nav>
  )
}

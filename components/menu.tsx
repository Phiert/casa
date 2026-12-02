"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", texto: "Início" },
  { href: "/casa", texto: "Casas" },
]

export function Menu() {
  const caminho = usePathname()
  return (
    <nav className="flex items-center gap-2 border-b bg-primary px-8 py-3 text-primary-foreground shadow-sm">
      <span className="mr-6 text-lg font-bold">🏠 Imobiliária</span>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={cn(
            "rounded-md px-4 py-2 font-medium transition-colors hover:bg-primary-foreground/20",
            caminho === l.href && "bg-primary-foreground/25 underline underline-offset-4"
          )}
        >
          {l.texto}
        </Link>
      ))}
    </nav>
  )
}

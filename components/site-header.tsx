"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Register", href: "#register" },
  { label: "Slots", href: "#slots" },
  { label: "Point Table", href: "#points" },
  { label: "Find Team", href: "#search" },
  { label: "Highlights", href: "#highlights" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="#home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image
            src="/hstournament-logo.png"
            alt="HsTournament logo"
            width={40}
            height={40}
            className="h-9 w-9 rounded-md object-cover"
            priority
          />
          <span className="font-heading text-xl font-bold uppercase tracking-wider text-foreground">
            Hs<span className="text-fire">Tournament</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="sm" className="gap-1.5">
            <Link href="/admin">
              <Shield className="h-4 w-4" />
              Admin
            </Link>
          </Button>
          <Button asChild size="sm" className="font-semibold glow-fire">
            <a href="#register">Register Now</a>
          </Button>
        </div>

        <button
          className="rounded-md p-2 text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <Button asChild variant="ghost" size="sm" className="justify-start gap-1.5">
                <Link href="/admin" onClick={() => setOpen(false)}>
                  <Shield className="h-4 w-4" />
                  Admin Dashboard
                </Link>
              </Button>
              <Button asChild size="sm" className="font-semibold">
                <a href="#register" onClick={() => setOpen(false)}>
                  Register Now
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

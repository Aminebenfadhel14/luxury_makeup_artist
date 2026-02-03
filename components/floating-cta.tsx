"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function FloatingCTA() {
  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-4 w-full md:hidden">
      <div className="mx-auto max-w-sm shadow-lg">
        <Button
          asChild
          className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-4 text-sm tracking-[0.18em] uppercase flex items-center justify-center gap-2"
        >
          <Link href="#contact">
            <MessageCircle className="h-4 w-4" /> Reserver par WhatsApp
          </Link>
        </Button>
      </div>
    </div>
  )
}

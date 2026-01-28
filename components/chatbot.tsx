"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { MessageCircle, Send, X, Sparkles, Loader2 } from "lucide-react"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Bonjour, je suis SarraBot. Je peux vérifier vos disponibilités, recommander une robe ou un maquillage, et préparer votre devis.",
    },
  ])
  const [input, setInput] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>(["Vérifier une date", "Voir les robes", "Préparer un devis"])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, open])

  const sendMessage = async (content: string) => {
    if (!content.trim()) return
    const nextMessages = [...messages, { role: "user", content: content.trim() }]
    setMessages(nextMessages)
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      })

      if (!response.ok) throw new Error("Réponse serveur inattendue")
      const data = await response.json()
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }])
      if (data.suggestions) {
        setSuggestions(data.suggestions)
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Désolé, je ne parviens pas à répondre pour le moment. Vous pouvez m'appeler au +33 6 00 00 00 00.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {open && (
          <Card className="w-full max-w-sm sm:max-w-md shadow-2xl border-border/60 bg-card/95 backdrop-blur">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/60">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold">SarraBot</p>
                  <p className="text-xs text-muted-foreground">Réponses instantanées</p>
                </div>
              </div>
              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="px-4 pt-4 pb-2 max-h-[360px] overflow-y-auto space-y-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`rounded-2xl px-3 py-2 text-sm leading-relaxed shadow-sm max-w-[85%] ${
                      msg.role === "user"
                        ? "bg-foreground text-background"
                        : "bg-muted text-foreground border border-border/60"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-3 py-2 text-sm bg-muted text-foreground border border-border/60 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sarra réfléchit...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {suggestions.length > 0 && (
              <div className="px-4 pb-3 flex flex-wrap gap-2">
                {suggestions.slice(0, 3).map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs"
                    onClick={() => sendMessage(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 pb-4">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question..."
                className="rounded-full border-border"
              />
              <Button type="submit" size="icon" disabled={loading} className="rounded-full h-10 w-10">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </form>
          </Card>
        )}

        <Button
          onClick={() => setOpen((prev) => !prev)}
          size="lg"
          className="rounded-full shadow-lg bg-foreground text-background hover:bg-foreground/90 px-4 py-3 flex items-center gap-2"
        >
          <MessageCircle className="h-5 w-5" />
          <span>Chat en direct</span>
        </Button>
      </div>
    </>
  )
}

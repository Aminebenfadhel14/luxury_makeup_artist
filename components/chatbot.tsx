"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { MessageCircle, Send, X, Sparkles, Loader2 } from "lucide-react"
import { siteConfig } from "@/lib/data"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Bonjour, je suis SarraBot. Je peux vérifier vos disponibilités, recommander une robe ou un maquillage, et préparer votre devis.",
    },
  ])
  const [input, setInput] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([
    "Vérifier une date",
    "Voir les robes",
    "Préparer un devis",
  ])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, open])

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return

    const userMsg: ChatMessage = { role: "user", content: content.trim() }
    const nextMessages: ChatMessage[] = [...messages, userMsg]

    // Optimistically add user message + empty assistant placeholder
    setMessages([...nextMessages, { role: "assistant", content: "" }])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      })

      if (!response.ok || !response.body) throw new Error("Réponse serveur inattendue")

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let sseBuffer = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        sseBuffer += decoder.decode(value, { stream: true })
        const parts = sseBuffer.split("\n\n")
        sseBuffer = parts.pop() ?? ""

        for (const part of parts) {
          for (const line of part.split("\n")) {
            if (!line.startsWith("data: ")) continue
            const payload = line.slice(6)
            if (payload === "[DONE]") break

            try {
              const event = JSON.parse(payload)

              if (event.type === "text") {
                setMessages((prev) => {
                  const msgs = [...prev]
                  const last = msgs[msgs.length - 1]
                  msgs[msgs.length - 1] = {
                    ...last,
                    content: last.content + (event.content as string),
                  }
                  return msgs
                })
              } else if (event.type === "done") {
                // Replace last message with marker-stripped clean content
                setMessages((prev) => {
                  const msgs = [...prev]
                  msgs[msgs.length - 1] = {
                    ...msgs[msgs.length - 1],
                    content: event.content as string,
                  }
                  return msgs
                })
              } else if (event.type === "suggestions") {
                setSuggestions(event.content as string[])
              }
            } catch {
              // malformed SSE line — ignore
            }
          }
        }
      }
    } catch {
      // On error: replace placeholder with a fallback message
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content: `Désolé, je ne parviens pas à répondre pour le moment. Vous pouvez contacter Sarra au +216 ${siteConfig.phone}.`,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: { preventDefault(): void }) => {
    e.preventDefault()
    sendMessage(input)
  }

  const isStreaming =
    loading &&
    messages.length > 0 &&
    messages[messages.length - 1].role === "assistant"

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {open && (
          <Card className="w-full max-w-sm sm:max-w-md shadow-2xl border-border/60 bg-card/95 backdrop-blur">
            {/* Header */}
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
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8"
                onClick={() => setOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <div className="px-4 pt-4 pb-2 max-h-[360px] overflow-y-auto space-y-3">
              {messages.map((msg, idx) => {
                const isLast = idx === messages.length - 1
                const showCursor = isLast && msg.role === "assistant" && isStreaming
                return (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`rounded-2xl px-3 py-2 text-sm leading-relaxed shadow-sm max-w-[85%] whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-foreground text-background"
                          : "bg-muted text-foreground border border-border/60"
                      }`}
                    >
                      {msg.content}
                      {showCursor && (
                        <span className="inline-block w-0.5 h-[1em] bg-current animate-pulse ml-0.5 align-middle" />
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Spinner shown only while waiting for the very first token */}
              {loading && !isStreaming && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-3 py-2 text-sm bg-muted text-foreground border border-border/60 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sarra réfléchit…
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && !loading && (
              <div className="px-4 pb-3 flex flex-wrap gap-2">
                {suggestions.slice(0, 3).map((s) => (
                  <Button
                    key={s}
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 pb-4"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question…"
                className="rounded-full border-border"
                disabled={loading}
              />
              <Button
                type="submit"
                size="icon"
                disabled={loading || !input.trim()}
                className="rounded-full h-10 w-10"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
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

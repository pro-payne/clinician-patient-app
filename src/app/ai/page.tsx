"use client";

import NavBar from "@/components/NavBar";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Message = { role: "user" | "assistant"; content: string };

export default function AIPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", { method: "POST", body: JSON.stringify({ prompt: input }) });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "! Something went wrong." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavBar />
      <main className="p-6 max-w-xl mx-auto">
        <div className="space-y-3 mb-4 border rounded-md p-4 h-80 overflow-y-auto bg-muted">
          {messages.map((m, i) => (
            <p key={i} className={m.role === "user" ? "text-right" : "text-left text-gray-600"}>
              <strong>{m.role === "user" ? "You: " : "AI: "}</strong>
              {m.content}
            </p>
          ))}
          {loading && <p className="italic text-gray-400">AI is typing...</p>}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Ask me something..."
            value={input}
            onChange={(e: any) => setInput(e.target.value)}
            disabled={loading}
          />
          <Button onClick={handleAsk} disabled={loading}>
            Ask
          </Button>
        </div>
      </main>
    </>
  );
}

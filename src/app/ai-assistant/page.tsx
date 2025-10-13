"use client";

import React, { FormEvent, useEffect, useRef, useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import NavBar from "@/components/NavBar";
import { useAuthStore } from "@/store/useAuthStore";

/* Small typed message model */
type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  pending?: boolean;
};

function uid(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 9);
}

// Chat bubble component
function ChatBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}
      aria-live="polite"
    >
      <div
        className={
          (isUser
            ? "bg-blue-600 text-white"
            : "bg-white dark:bg-zinc-800 text-gray-900 dark:text-gray-100") +
          " max-w-[80%] p-3 rounded-lg shadow-sm"
        }
        role={isUser ? "status" : "article"}
      >
        <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
          {message.text}
        </div>
        {message.pending && (
          <div className="mt-2 text-xs text-gray-500" aria-hidden>
            <span className="typing-dots inline-block align-middle">
              <span className="dot" /> <span className="dot" />
              <span className="dot" />
            </span>
            thinking...
          </div>
        )}
      </div>
    </div>
  );
}

export default function AssistantPage() {
  // const user = useAuthStore((state) => state.user);
  const [messages, setMessages] = useState<Message[]>(() => {
    // Load persisted messages
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("assistant-messages");
      if (stored) return JSON.parse(stored);
    }
    return [
      {
        id: uid("a-"),
        role: "assistant",
        text: `Hi! How can I help you today? Please share your current symptoms, any medical history, and if you have any allergies.`,
      },
    ];
  });

  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Persist messages to localStorage
  useEffect(() => {
    localStorage.setItem("assistant-messages", JSON.stringify(messages));
  }, [messages]);

  const postPrompt = async (prompt: string) => {
    setError(null);
    if (!prompt.trim()) return;

    const userMsg: Message = { id: uid("u-"), role: "user", text: prompt };
    setMessages((m) => [...m, userMsg]);

    const assistantId = uid("a-");
    const assistantMsg: Message = {
      id: assistantId,
      role: "assistant",
      text: " ",
      pending: true,
    };
    setMessages((m) => [...m, assistantMsg]);
    setPending(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload?.error || "Request failed");
      }

      const data = await res.json();
      const reply: string = data?.reply ?? "No reply";

      setMessages((m) =>
        m.map((msg) =>
          msg.id === assistantId ? { ...msg, text: reply, pending: false } : msg
        )
      );
    } catch (err: any) {
      setMessages((m) => m.filter((msg) => msg.id !== assistantId));
      setError(err?.message || "Network error");
    } finally {
      setPending(false);
    }
  };

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || pending) return;
    const prompt = input.trim();
    setInput("");
    inputRef.current?.focus();
    await postPrompt(prompt);
  };

  return (
    <ProtectedRoute>
      <NavBar />
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-3">AI Assistant</h1>

        <section
          aria-label="Chat transcript"
          className="border rounded-lg p-4 mb-4 bg-white dark:bg-zinc-800"
          style={{ minHeight: 220 }}
        >
          <div className="space-y-2">
            {messages.map((m) => (
              <ChatBubble key={m.id} message={m} />
            ))}
          </div>
        </section>

        <form onSubmit={handleSubmit} className="flex gap-2 items-center">
          <label htmlFor="assistant-prompt" className="sr-only">
            Ask the AI assistant
          </label>
          <input
            id="assistant-prompt"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the assistant (e.g., 'Summarize latest vitals')"
            className="flex-1 rounded border px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300 dark:bg-zinc-900"
            disabled={pending}
            aria-disabled={pending}
          />
          <button
            type="submit"
            className={
              "px-4 py-2 rounded " +
              (pending
                ? "bg-gray-300 text-gray-700 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700")
            }
            disabled={pending}
            aria-busy={pending}
          >
            {pending ? "Thinking…" : "Ask"}
          </button>
        </form>

        {error && <p className="mt-3 text-sm text-red-600">Error: {error}</p>}

        <style jsx>{`
          .typing-dots .dot {
            display: inline-block;
            width: 6px;
            height: 6px;
            margin-right: 4px;
            background: currentColor;
            border-radius: 50%;
            opacity: 0.3;
            animation: blink 1s infinite;
          }
          .typing-dots .dot:nth-child(2) {
            animation-delay: 0.15s;
          }
          .typing-dots .dot:nth-child(3) {
            animation-delay: 0.3s;
          }
          @keyframes blink {
            0%,
            80%,
            100% {
              opacity: 0.3;
            }
            40% {
              opacity: 1;
            }
          }
        `}</style>
      </main>
    </ProtectedRoute>
  );
}

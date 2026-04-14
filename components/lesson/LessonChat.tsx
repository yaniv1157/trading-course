"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface LessonChatProps {
  lessonTitle: string;
  stageTitle: string;
  theoryContent?: string;
}

export function LessonChat({ lessonTitle, stageTitle, theoryContent }: LessonChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, isOpen]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    const assistantMessage: Message = { role: "assistant", content: "" };
    setMessages([...updatedMessages, assistantMessage]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          lessonContext: {
            lessonTitle,
            stageTitle,
            theoryContent,
          },
        }),
      });

      if (!res.body) throw new Error("No stream");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: accumulated };
          return updated;
        });
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "שגיאה — נסה שוב.",
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full font-bold text-base transition-all"
        style={{
          background: "#F5A623",
          color: "#1a1a1a",
          boxShadow: "0 4px 20px rgba(0,0,0,0.35), 0 0 0 3px #1a1a1a",
        }}
        title="שאל מומחה"
      >
        <span className="text-xl">🤖</span>
        <span>שאל מומחה</span>
        {messages.length > 0 && !isOpen && (
          <span
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold"
            style={{ background: "var(--color-accent)", color: "white" }}
          >
            {messages.filter((m) => m.role === "assistant").length}
          </span>
        )}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div
          className="fixed bottom-20 left-6 z-50 flex flex-col rounded-2xl shadow-2xl overflow-hidden"
          style={{
            width: "360px",
            height: "500px",
            background: "var(--color-bg)",
            border: "2px solid var(--color-primary)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ background: "var(--color-section-dark)", color: "white" }}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <div>
                <p className="font-bold text-base leading-tight">מומחה מסחר</p>
                <p className="text-xs opacity-60">{lessonTitle}</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/60 hover:text-white text-xl leading-none"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.length === 0 && (
              <div
                className="text-center p-4 rounded-xl text-base"
                style={{ background: "rgba(0,0,0,0.04)", color: "var(--color-text-secondary)" }}
              >
                <p className="text-2xl mb-2">💬</p>
                <p className="font-semibold mb-1">יש שאלה על השיעור?</p>
                <p className="text-sm">שאל אותי כל דבר — אני כאן לעזור להבין</p>
                <div className="mt-3 space-y-2 text-right">
                  {["למה זה עובד ככה?", "תסביר עם דוגמה", "מה הכי חשוב לזכור?"].map((q) => (
                    <button
                      key={q}
                      onClick={() => { setInput(q); inputRef.current?.focus(); }}
                      className="block w-full text-right px-3 py-2 rounded-lg text-sm transition-colors hover:opacity-80"
                      style={{ background: "var(--color-primary)", color: "white" }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-start" : "justify-end"}`}
              >
                <div
                  className="max-w-[85%] px-3 py-2 rounded-2xl text-base leading-relaxed whitespace-pre-wrap"
                  style={
                    msg.role === "user"
                      ? { background: "var(--color-primary)", color: "white" }
                      : {
                          background: "white",
                          color: "var(--color-text-primary)",
                          border: "1px solid var(--color-border-light)",
                        }
                  }
                >
                  {msg.content || (
                    <span className="opacity-50 text-sm">מקליד...</span>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            className="flex gap-2 p-3"
            style={{ borderTop: "1px solid var(--color-border-light)" }}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="שאל שאלה..."
              rows={1}
              disabled={isLoading}
              className="flex-1 resize-none rounded-xl px-3 py-2 text-base outline-none"
              style={{
                background: "rgba(0,0,0,0.04)",
                border: "1px solid var(--color-border-light)",
                color: "var(--color-text-primary)",
                maxHeight: "80px",
                fontFamily: "inherit",
              }}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className="px-3 py-2 rounded-xl font-bold text-base transition-all disabled:opacity-40"
              style={{ background: "var(--color-primary)", color: "white", minWidth: "44px" }}
            >
              {isLoading ? "⏳" : "↑"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

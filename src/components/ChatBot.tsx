"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  action?: ChatAction;
}

const QUICK_PROMPTS = [
  { label: "RO Purifiers & Products", icon: "water_drop" },
  { label: "Book Free Water Test", icon: "science" },
  { label: "Industrial / Commercial RO", icon: "factory" },
  { label: "Water Softeners & STP", icon: "tune" },
  { label: "Contact & Office HQ", icon: "call" },
];

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getInitialMessages(): ChatMessage[] {
  return [
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! Welcome to Water Zone. I can help you explore domestic, commercial, and industrial RO systems, water softeners, STP/ETP plants, or book a free water quality test.",
      time: "Now",
    },
  ];
}

function generateWaterZoneReply(input: string): {
  text: string;
  action?: ChatAction;
} {
  const q = input.trim().toLowerCase();

  if (
    q.includes("test") ||
    q.includes("tds") ||
    q.includes("quality") ||
    q.includes("free") ||
    q.includes("check")
  ) {
    return {
      text: "We offer a complimentary Water Quality & TDS Test for homes, commercial spaces, and industries in Coimbatore and surrounding areas. Schedule your free assessment online or call +91 7867891999.",
      action: { label: "Book Free Water Test", href: "/contact-us#schedule" },
    };
  }

  if (
    q.includes("industrial") ||
    q.includes("commercial") ||
    q.includes("plant") ||
    q.includes("hotel") ||
    q.includes("hospital") ||
    q.includes("factory")
  ) {
    return {
      text: "Water Zone engineers customised Commercial & Industrial RO Plants (from 100 LPH to large-scale capacities) tailored to your raw water TDS, daily flow, and process requirements.",
      action: { label: "Request Plant Quote", href: "/contact-us" },
    };
  }

  if (
    q.includes("stp") ||
    q.includes("etp") ||
    q.includes("sewage") ||
    q.includes("effluent") ||
    q.includes("softener") ||
    q.includes("conditioner") ||
    q.includes("hard water") ||
    q.includes("rainwater")
  ) {
    return {
      text: "We design and install Sewage Treatment Plants (STP), Effluent Treatment Plants (ETP), Water Softeners, Nano Water Conditioners, and Rainwater Harvesting systems for long-term water management.",
      action: { label: "Explore Solutions", href: "/#our-solutions" },
    };
  }

  if (
    q.includes("product") ||
    q.includes("purifier") ||
    q.includes("domestic") ||
    q.includes("ro") ||
    q.includes("uv") ||
    q.includes("dispenser") ||
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("model")
  ) {
    return {
      text: "Our flagship collection includes Aura Pro 9-Stage RO, Vortex Touch Hot & Chilled Dispenser, HydroGenesis Whole House Systems, and commercial purification models. Browse all specs on our Products page.",
      action: { label: "View Our Products", href: "/our-products" },
    };
  }

  if (
    q.includes("service") ||
    q.includes("amc") ||
    q.includes("maintenance") ||
    q.includes("repair") ||
    q.includes("filter") ||
    q.includes("support")
  ) {
    return {
      text: "Our dedicated Coimbatore technical team handles installation, filter replacements, membrane checks, and ongoing AMC service support. Call Customer Care directly on +91 7867891999.",
      action: { label: "Call +91 7867891999", href: "tel:+917867891999", external: true },
    };
  }

  if (
    q.includes("contact") ||
    q.includes("address") ||
    q.includes("location") ||
    q.includes("office") ||
    q.includes("hq") ||
    q.includes("phone") ||
    q.includes("email") ||
    q.includes("coimbatore") ||
    q.includes("tatabad")
  ) {
    return {
      text: "Water Zone HQ: NO:12, Thirumugam Nilayam, West Power House Road, Near Post Office, Tatabad, Coimbatore - 641012. Call +91 98430 17435 / +91 7867891999 or email info@waterzone.in.",
      action: { label: "Visit Contact Page", href: "/contact-us" },
    };
  }

  if (
    q.includes("dealer") ||
    q.includes("franchise") ||
    q.includes("partner") ||
    q.includes("login")
  ) {
    return {
      text: "Looking for partner portal access? You can sign in as a Dealer or Franchise Partner or reach out to our Coimbatore office for dealership enquiries.",
      action: { label: "Contact Water Zone", href: "/contact-us" },
    };
  }

  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("hey") ||
    q.includes("good")
  ) {
    return {
      text: "Hello! How can I assist you today? Ask about Domestic or Industrial RO purifiers, Water Softeners, STP/ETP plants, or booking a Free Water Test.",
      action: { label: "Explore Products", href: "/our-products" },
    };
  }

  return {
    text: "Thanks for reaching out to Water Zone! For tailored system recommendations, pricing, or service support in Coimbatore, schedule a free water consultation or call +91 7867891999.",
    action: { label: "Contact Our Team", href: "/contact-us" },
  };
}

interface ChatBotProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function ChatBot({
  isOpen: controlledOpen,
  onOpenChange,
}: ChatBotProps = {}) {
  const pathname = usePathname();
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen ?? internalOpen;

  function setOpen(next: boolean) {
    if (onOpenChange) {
      onOpenChange(next);
    } else {
      setInternalOpen(next);
    }
  }
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(getInitialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const nextIdRef = useRef(1);

  const shouldHide =
    pathname?.startsWith("/dealer") || pathname?.startsWith("/franchise");

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        if (onOpenChange) onOpenChange(false);
        else setInternalOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  if (shouldHide) {
    return null;
  }

  function sendPrompt(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    nextIdRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${nextIdRef.current}`,
      sender: "user",
      text: trimmed,
      time: formatCurrentTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    replyTimerRef.current = window.setTimeout(() => {
      const reply = generateWaterZoneReply(trimmed);
      nextIdRef.current += 1;
      const botMsg: ChatMessage = {
        id: `b-${nextIdRef.current}`,
        sender: "bot",
        text: reply.text,
        time: formatCurrentTime(),
        action: reply.action,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 380);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendPrompt(input);
  }

  function handleReset() {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }
    setIsTyping(false);
    setMessages(getInitialMessages());
  }

  return (
    <div className="wz-chat-root" aria-live="polite">
      {isOpen && (
        <section
          className="wz-chat-window"
          aria-label="Water Zone Assistant Chatbot"
        >
          {/* GoDaddy-Inspired Clean White Header Bar */}
          <div className="wz-chat-header">
            <div className="wz-chat-header-info">
              <div className="wz-chat-avatar">
                <img
                  src="/water-zone.png"
                  alt="Water Zone"
                  className="wz-chat-avatar-logo"
                />
                <span className="wz-chat-status-dot" />
              </div>
              <div>
                <div className="wz-chat-title-row">
                  <h2 className="wz-chat-title">Water Zone Assistant</h2>
                  <span className="wz-chat-live-pill">24/7</span>
                </div>
                <p className="wz-chat-subtitle">
                  Ask a question &bull; Coimbatore HQ
                </p>
              </div>
            </div>

            <div className="wz-chat-header-actions">
              <button
                type="button"
                onClick={handleReset}
                title="Start new conversation"
                aria-label="Reset conversation"
                className="wz-chat-icon-btn"
              >
                <span className="material-symbols-outlined wz-ic-18">
                  refresh
                </span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Minimize chat"
                aria-label="Close chat"
                className="wz-chat-icon-btn"
              >
                <span className="material-symbols-outlined wz-ic-18">
                  close
                </span>
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="wz-chat-messages">
            <div className="wz-chat-session-pill">
              <span>VIRTUAL ASSISTANT &bull; TODAY</span>
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`wz-chat-msg-row ${
                  msg.sender === "user"
                    ? "wz-chat-msg-row-user"
                    : "wz-chat-msg-row-bot"
                }`}
              >
                {msg.sender === "bot" && (
                  <span className="wz-chat-bot-badge" aria-hidden="true">
                    <span className="material-symbols-outlined wz-ic-15">
                      smart_toy
                    </span>
                  </span>
                )}

                <div
                  className={`wz-chat-bubble ${
                    msg.sender === "user"
                      ? "wz-chat-bubble-user"
                      : "wz-chat-bubble-bot"
                  }`}
                >
                  <p className="wz-chat-bubble-text">{msg.text}</p>
                  {msg.action && (
                    <div className="wz-chat-action-wrap">
                      {msg.action.external ? (
                        <a
                          href={msg.action.href}
                          className="wz-chat-action-link"
                        >
                          <span>{msg.action.label}</span>
                          <span className="material-symbols-outlined wz-ic-14">
                            arrow_forward
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={msg.action.href}
                          onClick={() => setOpen(false)}
                          className="wz-chat-action-link"
                        >
                          <span>{msg.action.label}</span>
                          <span className="material-symbols-outlined wz-ic-14">
                            arrow_forward
                          </span>
                        </Link>
                      )}
                    </div>
                  )}
                  <span className="wz-chat-time">{msg.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="wz-chat-msg-row wz-chat-msg-row-bot">
                <span className="wz-chat-bot-badge" aria-hidden="true">
                  <span className="material-symbols-outlined wz-ic-15">
                    smart_toy
                  </span>
                </span>
                <div className="wz-chat-bubble wz-chat-bubble-bot wz-chat-typing">
                  <span className="wz-chat-typing-dot" />
                  <span className="wz-chat-typing-dot" />
                  <span className="wz-chat-typing-dot" />
                </div>
              </div>
            )}

            {/* GoDaddy-Style Outlined Option Buttons */}
            <div className="wz-chat-chips-wrap">
              <span className="wz-chat-chips-label">How can we help today?</span>
              <div className="wz-chat-chips">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt.label}
                    type="button"
                    onClick={() => sendPrompt(prompt.label)}
                    className="wz-chat-chip"
                  >
                    <span className="wz-chat-chip-left">
                      <span className="material-symbols-outlined wz-ic-15 wz-chat-chip-ic">
                        {prompt.icon}
                      </span>
                      <span>{prompt.label}</span>
                    </span>
                    <span
                      className="material-symbols-outlined wz-ic-14 wz-chat-chip-arrow"
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div ref={messagesEndRef} />
          </div>

          {/* Crisp Framed Composer Box */}
          <div className="wz-chat-composer-wrap">
            <form onSubmit={handleSubmit} className="wz-chat-form">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question here..."
                aria-label="Type your message"
                className="wz-chat-input"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="wz-chat-send-btn"
              >
                <span className="material-symbols-outlined wz-ic-18">
                  arrow_upward
                </span>
              </button>
            </form>
            <p className="wz-chat-footer-note">
              Water Zone Virtual Assistant &bull; +91 7867891999
            </p>
          </div>
        </section>
      )}

      {/* Floating Bottom-Right Circular Launcher */}
      <button
        type="button"
        onClick={() => setOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Water Zone chat" : "Open Water Zone chat"}
        title={isOpen ? "Close chat" : "Chat with Water Zone"}
        className={`wz-chat-fab ${isOpen ? "wz-chat-fab-open" : ""}`}
      >
        <span className="wz-chat-fab-orb">
          <span className="material-symbols-outlined wz-ic-24 wz-ms-fill">
            {isOpen ? "close" : "chat_bubble"}
          </span>
        </span>
        <span className="wz-chat-fab-badge" aria-hidden="true">
          <span className="material-symbols-outlined wz-ic-14 wz-ms-fill">
            {isOpen ? "expand_more" : "smart_toy"}
          </span>
        </span>
      </button>
    </div>
  );
}

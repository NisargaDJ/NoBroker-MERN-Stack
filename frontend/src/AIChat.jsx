
import { useState, useEffect, useRef } from "react";
import {
  X,
  Send,
  Paperclip,
  FileText,
  Images,
  Camera,
  Maximize2,
  Minimize2,
  Info,
  RotateCcw,
} from "lucide-react";
import axios from "axios";
import "./AIChat.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

function createWelcomeMessage() {
  return {
    role: "assistant",
    content:
      "Welcome to the NoBroker Assistant. How can I help you?",
    timestamp: new Date().toISOString(),
  };
}

function formatTime(timestamp) {
  return new Date(timestamp)
    .toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toUpperCase();
}

// NoBroker logo
function NoBrokerLogo({ size = 25 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 3C12.4 3 3 12.4 3 24
        C3 28.5 4.4 32.6 7 36
        L4 44L15 41
        C17.8 43 20.8 44 24 44
        C35.6 44 45 34.6 45 23.5
        C45 12.2 35.6 3 24 3Z"
        fill="white"
      />

      <path
        d="M16 15L32 32"
        stroke="#ff3055"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <circle
        cx="18"
        cy="29"
        r="3.8"
        stroke="#ff3055"
        strokeWidth="3"
      />

      <circle
        cx="30"
        cy="17"
        r="3.8"
        stroke="#ff3055"
        strokeWidth="3"
      />
    </svg>
  );
}

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [attachmentMenu, setAttachmentMenu] =
    useState(false);

  const [attachment, setAttachment] =
    useState(null);

  const [preview, setPreview] = useState("");

  const [messages, setMessages] = useState(
    () => {
      try {
        const saved = JSON.parse(sessionStorage.getItem("nobrokerAIChat") || "[]");
        if (Array.isArray(saved) && saved.length && saved.every(m => m && typeof m.content === "string" && m.timestamp)) return saved.map(({role, content, timestamp}) => ({role, content, timestamp}));
      } catch {}
      return [createWelcomeMessage()];
    }
  );

  useEffect(() => {
    try {
      sessionStorage.setItem("nobrokerAIChat", JSON.stringify(messages));
    } catch {
      // Storage may be unavailable or full.
    }
  }, [messages]);

  const bottomRef = useRef(null);
  const documentRef = useRef(null);
  const galleryRef = useRef(null);
  const cameraRef = useRef(null);
  const sendingRef = useRef(false);
  const requestRef = useRef(null);
  const sessionRef = useRef(0);

  // Scroll to latest message
  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages, loading, open]);

  // Create and clean up attachment preview
  useEffect(() => {
    if (
      !attachment ||
      !attachment.type.startsWith("image/")
    ) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(attachment);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [attachment]);

  // Cancel request when component is removed
  useEffect(() => {
    return () => {
      sessionRef.current += 1;
      requestRef.current?.abort();
    };
  }, []);

  // Start a fresh chat
  function resetChat() {
    sessionRef.current += 1;

    requestRef.current?.abort();
    requestRef.current = null;

    sendingRef.current = false;

    setMessages([createWelcomeMessage()]);
    setInput("");
    setError("");
    setLoading(false);
    setAttachment(null);
    setAttachmentMenu(false);
    setExpanded(false);
  }

  function openChat() {
    setOpen(true);
  }

  function closeChat() {
    setAttachmentMenu(false);
    setOpen(false);
  }

  // Select document or image
  function selectAttachment(event) {
    const file = event.target.files?.[0];

    event.target.value = "";

    setAttachmentMenu(false);

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Please select a file smaller than 5 MB.");
      return;
    }

    const supported =
      /\.(pdf|doc|docx|txt|csv|jpg|jpeg|png|webp)$/i
        .test(file.name);

    if (!supported) {
      setError("This file type is not supported.");
      return;
    }

    setAttachment(file);
    setError("");
  }

  function removeAttachment() {
    setAttachment(null);
    setError("");
  }

  // Send question to Ollama backend
  async function sendMessage(event) {
    event.preventDefault();

    if (loading || sendingRef.current) return;

    // Attachment backend will be added separately.
    // Do not silently send or ignore selected files.
    if (attachment) {
      setError(
        "Attachment processing is not enabled yet. " +
        "Remove the attachment to send a text message."
      );
      return;
    }

    const question = input.trim();

    if (!question) return;

    sendingRef.current = true;

    const session = sessionRef.current;
    const controller = new AbortController();

    requestRef.current = controller;

    const history = messages
      .slice(1)
      .slice(-6)
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: question,
        timestamp: new Date().toISOString(),
      },
    ]);

    setInput("");
    setError("");
    setLoading(true);
    setAttachmentMenu(false);

    try {
      const response = await axios.post(
        `${API_URL}/api/ai/chat`,
        {
          message: question,
          history,
        },
        {
          timeout: 190000,
          signal: controller.signal,
        }
      );

      if (session !== sessionRef.current) return;

      const data = response.data;

      if (
        !data.success ||
        typeof data.reply !== "string"
      ) {
        throw new Error("Invalid AI response");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toISOString(),


        },
      ]);
    } catch (err) {
      if (
        session !== sessionRef.current ||
        controller.signal.aborted
      ) {
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to connect to AI. Please try again."
      );
    } finally {
      if (session === sessionRef.current) {
        setLoading(false);
        sendingRef.current = false;
        requestRef.current = null;
      }
    }
  }

  return (
    <div className="nb-ai-widget">
      {open && (
        <section
          className={`nb-ai-window ${
            expanded ? "expanded" : ""
          }`}
          aria-label="NoBroker Support"
        >
          {/* Chat header */}

          <div className="nb-ai-header">
            <div className="nb-ai-brand-logo">
              <NoBrokerLogo size={28} />
            </div>

            <div className="nb-ai-heading">
              <strong>NoBroker Support</strong>
            </div>

            <button
              type="button"
              className="nb-ai-expand"
              title="New Chat"
              aria-label="Start new chat"
              onClick={() => {
                if (window.confirm("Start a new conversation?")) resetChat();
              }}
            >
              <RotateCcw size={16} />
            </button>

            <button
              type="button"
              className="nb-ai-expand"
              onClick={() =>
                setExpanded((previous) => !previous)
              }
              aria-label={
                expanded
                  ? "Minimize chat"
                  : "Expand chat"
              }
            >
              {expanded ? (
                <Minimize2 size={19} />
              ) : (
                <Maximize2 size={19} />
              )}
            </button>

            <button
              type="button"
              className="nb-ai-close"
              onClick={closeChat}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat messages */}

          <div
            className="nb-ai-messages"
            role="log"
            aria-live="polite"
          >
            <div
              className="nb-ai-date"
              style={{
                alignSelf: "center",
                background: "#eae7e5",
                color: "#777777",
                padding: "5px 15px",
                borderRadius: "5px",
                fontSize: "11px",
                flexShrink: 0,
              }}
            >
              {new Date(messages[0].timestamp)
                .toDateString() ===
              new Date().toDateString()
                ? "Today"
                : new Date(messages[0].timestamp)
                    .toLocaleDateString("en-IN")}
            </div>

            <div className="nb-ai-notice">
              <Info size={15} />

              <span>
                Do not share passwords, OTPs or
                private payment details in this chat.
              </span>
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`nb-ai-message ${message.role}`}
              >
                {message.role === "assistant" && (
                  <div className="nb-ai-avatar">
                    <NoBrokerLogo size={21} />
                  </div>
                )}

                <div className="nb-ai-message-body">
                  <div className="nb-ai-bubble">
                    {message.role === "assistant" && (
                      <div className="nb-ai-sender">
                        NoBroker
                      </div>
                    )}

                    {message.content}

                    <span className="nb-ai-time">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>

                </div>
              </div>
            ))}

            {loading && (
              <div className="nb-ai-message assistant">
                <div className="nb-ai-avatar">
                  <NoBrokerLogo size={21} />
                </div>

                <div className="nb-ai-bubble">
                  <div className="nb-ai-sender">
                    NoBroker
                  </div>

                  Typing...
                </div>
              </div>
            )}

            {error && (
              <p className="nb-ai-error" role="alert">
                {error}
              </p>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Hidden file inputs */}

          <input
            ref={documentRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt,.csv"
            style={{ display: "none" }}
            onChange={selectAttachment}
          />

          <input
            ref={galleryRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            style={{ display: "none" }}
            onChange={selectAttachment}
          />

          <input
            ref={cameraRef}
            type="file"
            accept="image/jpeg,image/png"
            capture="environment"
            style={{ display: "none" }}
            onChange={selectAttachment}
          />

          {/* Selected attachment preview */}

          {attachment && (
            <div className="nb-ai-attachment-preview">
              {preview ? (
                <img
                  src={preview}
                  alt="Selected attachment"
                />
              ) : (
                <FileText size={25} />
              )}

              <span>{attachment.name}</span>

              <button
                type="button"
                onClick={removeAttachment}
                aria-label="Remove attachment"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Message input */}

          <form
            className="nb-ai-form"
            onSubmit={sendMessage}
          >
            {/* Attachment options */}

            {attachmentMenu && (
              <div className="nb-ai-attachment-menu">
                <button
                  type="button"
                  onClick={() =>
                    documentRef.current?.click()
                  }
                >
                  <span
                    className="nb-ai-attachment-icon nb-ai-document"
                    style={{ background: "#9160cf" }}
                  >
                    <FileText size={24} />
                  </span>

                  Document
                </button>

                <button
                  type="button"
                  onClick={() =>
                    galleryRef.current?.click()
                  }
                >
                  <span
                    className="nb-ai-attachment-icon nb-ai-gallery"
                    style={{ background: "#ad68c5" }}
                  >
                    <Images size={24} />
                  </span>

                  Gallery
                </button>

                <button
                  type="button"
                  onClick={() =>
                    cameraRef.current?.click()
                  }
                >
                  <span
                    className="nb-ai-attachment-icon nb-ai-camera"
                    style={{ background: "#c60069" }}
                  >
                    <Camera size={24} />
                  </span>

                  Camera
                </button>
              </div>
            )}

            <input
              type="text"
              value={input}
              maxLength={2000}
              onChange={(event) =>
                setInput(event.target.value)
              }
              placeholder="Type your message here"
              aria-label="Your message"
              autoComplete="off"
            />

            <button
              type="button"
              className="nb-ai-attach"
              onClick={() =>
                setAttachmentMenu(
                  (previous) => !previous
                )
              }
              aria-label="Attach file"
              aria-expanded={attachmentMenu}
              disabled={loading}
            >
              <Paperclip size={23} />
            </button>

            {(input.trim() || attachment) && (
              <button
                type="submit"
                className="nb-ai-send"
                disabled={loading}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            )}
          </form>

          <div className="nb-ai-disclaimer">
            AI can make mistakes.
            Do not share private details.
          </div>
        </section>
      )}

      {/* Floating chatbot launcher */}

      {!open && (
        <>
          <button
            type="button"
            className="nb-ai-help"
            onClick={openChat}
          >
            Need a help?
          </button>

          <button
            type="button"
            className="nb-ai-launcher"
            onClick={openChat}
            aria-label="Open NoBroker Support"
            aria-expanded={false}
          >
            <NoBrokerLogo size={38} />
          </button>
        </>
      )}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { ChatMessage as ChatMessageType } from "./types";

interface ChatMessageProps {
  message: ChatMessageType;
  onSelectOption?: (option: string) => void;
  onToggleMultiOption?: (option: string) => void;
  selectedOptions?: string[];
  isLast?: boolean;
}

export function ChatMessageBubble({
  message,
  onSelectOption,
  onToggleMultiOption,
  selectedOptions = [],
  isLast,
}: ChatMessageProps) {
  const isAssistant = message.role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex ${isAssistant ? "justify-start" : "justify-end"} mb-6`}
    >
      <div className={`max-w-[85%] ${isAssistant ? "pr-8" : "pl-8"}`}>
        {/* Message content */}
        <div
          className={`
            rounded-2xl px-5 py-4
            ${
              isAssistant
                ? "glass text-white/90"
                : "bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-white"
            }
          `}
        >
          <p className="text-sm leading-relaxed whitespace-pre-line">
            {message.content}
          </p>

          {/* Multi-select options */}
          {message.options && message.multiSelect && (
            <div className="mt-4 space-y-2">
              {message.options.map((option) => {
                const isSelected = selectedOptions.includes(option);
                return (
                  <button
                    key={option}
                    onClick={() => onToggleMultiOption?.(option)}
                    className={`
                      w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-300
                      ${
                        isSelected
                          ? "bg-white/15 border border-white/20 text-white"
                          : "bg-white/5 border border-white/5 text-white/70 hover:bg-white/10 hover:border-white/10"
                      }
                    `}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`
                          w-4 h-4 rounded border flex items-center justify-center transition-all
                          ${
                            isSelected
                              ? "bg-white border-white"
                              : "border-white/30"
                          }
                        `}
                      >
                        {isSelected && (
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 10 10"
                            fill="none"
                          >
                            <path
                              d="M2 5L4 7L8 3"
                              stroke="#0a0a0a"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                      {option}
                    </span>
                  </button>
                );
              })}
              {selectedOptions.length > 0 && (
                <button
                  onClick={() => onSelectOption?.("__continue__")}
                  className="w-full mt-2 px-4 py-2.5 rounded-xl text-sm bg-white/10 hover:bg-white/15 border border-white/10 text-white/90 transition-all duration-300"
                >
                  Continue →
                </button>
              )}
            </div>
          )}

          {/* Single-select options */}
          {message.options && !message.multiSelect && (
            <div className="mt-4 space-y-2">
              {message.options.map((option) => (
                <button
                  key={option}
                  onClick={() => onSelectOption?.(option)}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-white/70 hover:text-white/90 transition-all duration-300"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Timestamp */}
        {isLast && (
          <p className="text-[10px] text-white/20 mt-1.5 px-1">
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        )}
      </div>
    </motion.div>
  );
}
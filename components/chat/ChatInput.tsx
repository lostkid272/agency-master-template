"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface ChatInputProps {
  placeholder?: string;
  onSubmit: (value: string) => void;
  disabled?: boolean;
}

export function ChatInput({
  placeholder = "Type your response…",
  onSubmit,
  disabled = false,
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isMultiLine = placeholder.length > 60;

  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus();
      textareaRef.current?.focus();
    }
  }, [disabled]);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSubmit(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div className="glass-strong rounded-2xl flex items-end gap-2 p-2">
        {isMultiLine ? (
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            onKeyDown={handleKeyDown}
            rows={2}
            className="flex-1 bg-transparent text-sm text-white placeholder-white/30 px-3 py-2 outline-none resize-none disabled:opacity-50"
          />
        ) : (
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-sm text-white placeholder-white/30 px-3 py-2 outline-none disabled:opacity-50"
          />
        )}

        <button
          onClick={handleSubmit}
          disabled={!value.trim() || disabled}
          className="
            px-4 py-2.5 rounded-xl text-xs font-medium
            bg-white/10 hover:bg-white/15 
            border border-white/10
            text-white/70 hover:text-white
            disabled:opacity-30 disabled:cursor-not-allowed
            transition-all duration-300
          "
        >
          Send
        </button>
      </div>
    </motion.div>
  );
}
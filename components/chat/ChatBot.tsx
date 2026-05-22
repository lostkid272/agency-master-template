"use client";

import { useState, useCallback, useRef, useEffect } from "react";

import { ChatMessage, ChatStep } from "./types";
import { ChatMessageBubble } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { ChatSummary } from "./ChatSummary";
import { chatConfig } from "./chat-config";
import { ProjectData } from "@/lib/types";
import {
  loadProjectData,
  saveProjectData,
  clearProjectData,
} from "@/lib/project-store";

// Simple uuid v4 generator fallback
function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

interface ChatBotProps {
  onComplete?: (data: ProjectData) => void;
}

const TYPING_DELAY = 400;

export function ChatBot({ onComplete }: ChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [projectData, setProjectData] = useState<ProjectData>(loadProjectData);
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [multiSelection, setMultiSelection] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  // Add an assistant message
  const addAssistantMessage = useCallback(
    (content: string, step?: ChatStep) => {
      const msg: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content,
        timestamp: Date.now(),
        options: step?.options,
        multiSelect: step?.multiSelect,
        customInput: step?.type === "text" || step?.type === "text-area",
        inputPlaceholder: step?.placeholder,
      };
      setMessages((prev) => [...prev, msg]);
      scrollToBottom();
    },
    [scrollToBottom]
  );

  // Add a user message
  const addUserMessage = useCallback(
    (content: string) => {
      const msg: ChatMessage = {
        id: generateId(),
        role: "user",
        content,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, msg]);
      scrollToBottom();
    },
    [scrollToBottom]
  );

  // Move to the next step
  const goToNextStep = useCallback(() => {
    setCurrentStepIndex((prev) => {
      const next = prev + 1;
      // Skip steps that are already answered
      let actualNext = next;
      while (actualNext < chatConfig.length) {
        const step = chatConfig[actualNext];
        if (step.skipIfAnswered) {
          actualNext++;
        } else {
          break;
        }
      }
      return actualNext;
    });
  }, []);

  // Process a text/textarea response
  const handleTextResponse = useCallback(
    (value: string) => {
      const step = chatConfig[currentStepIndex];
      if (!step || step.type === "multi-select" || step.type === "single-select")
        return;

      addUserMessage(value);

      if (step.field === "_start") {
        // Welcome - just proceed
        goToNextStep();
        return;
      }

      const update: Partial<ProjectData> = {
        [step.field]: value,
      } as any;
      const updated = saveProjectData(update);
      setProjectData(updated);
      goToNextStep();
    },
    [currentStepIndex, addUserMessage, goToNextStep]
  );

  // Handle option selection (for single and multi-select)
  const handleSelectOption = useCallback(
    (option: string) => {
      const step = chatConfig[currentStepIndex];
      if (!step) return;

      if (option === "__continue__") {
        // Finalize multi-select
        const update: Partial<ProjectData> = {
          [step.field]: [...multiSelection],
        } as any;
        const updated = saveProjectData(update);
        setProjectData(updated);
        setMultiSelection([]);
        addUserMessage(multiSelection.join(", "));
        goToNextStep();
        return;
      }

      if (step.multiSelect) {
        // Let the multi-select flow handle it through toggle
        return;
      }

      // Single select
      addUserMessage(option);
      const update: Partial<ProjectData> = {
        [step.field]: option,
      } as any;
      const updated = saveProjectData(update);
      setProjectData(updated);
      goToNextStep();
    },
    [currentStepIndex, multiSelection, addUserMessage, goToNextStep]
  );

  // Toggle multi-select option
  const handleToggleMultiOption = useCallback(
    (option: string) => {
      setMultiSelection((prev) =>
        prev.includes(option)
          ? prev.filter((o) => o !== option)
          : [...prev, option]
      );
    },
    []
  );

  // Initialize the conversation
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const loadAndStart = async () => {
      setIsTyping(true);
      // Simulate typing delay for welcome
      setTimeout(() => {
        addAssistantMessage(
          chatConfig[0].message,
          currentStepIndex === 0 ? chatConfig[0] : undefined
        );
        setIsTyping(false);
      }, 800);
    };

    loadAndStart();
  }, []);

  // When step changes, show the next question
  useEffect(() => {
    if (currentStepIndex >= chatConfig.length) {
      setIsComplete(true);
      onComplete?.(projectData);
      return;
    }

    const step = chatConfig[currentStepIndex];

    // If the step is the summary, show it
    if (step.field === "_summary") {
      // Summary is handled by the ChatSummary component
      return;
    }

    // Show the question with typing delay
    setIsTyping(true);
    const timer = setTimeout(() => {
      addAssistantMessage(step.message, step);
      setMultiSelection([]);
      setIsTyping(false);
    }, TYPING_DELAY);

    return () => clearTimeout(timer);
  }, [currentStepIndex]);

  const currentStep = chatConfig[currentStepIndex];
  const needsTextInput =
    currentStep &&
    (currentStep.type === "text" || currentStep.type === "text-area");

  const handleReset = () => {
    clearProjectData();
    setProjectData(loadProjectData());
    setMessages([]);
    setCurrentStepIndex(0);
    setIsComplete(false);
    setMultiSelection([]);
    initialized.current = false;

    setTimeout(() => {
      initialized.current = true;
      setIsTyping(true);
      setTimeout(() => {
        addAssistantMessage(chatConfig[0].message, chatConfig[0]);
        setIsTyping(false);
      }, 800);
    }, 100);
  };


  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        {messages.map((msg, i) => (
          <ChatMessageBubble
            key={msg.id}
            message={msg}
            isLast={i === messages.length - 1}
            onSelectOption={handleSelectOption}
            onToggleMultiOption={handleToggleMultiOption}
            selectedOptions={multiSelection}
          />
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start mb-6 pl-8">
            <div className="glass rounded-2xl px-5 py-4">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/30 animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 rounded-full bg-white/30 animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 rounded-full bg-white/30 animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}

        {/* Summary view */}
        {isComplete && (
          <div className="px-4">
            <ChatSummary
              data={projectData}
              onReset={handleReset}
            />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      {!isComplete && needsTextInput && currentStep && (
        <div className="border-t border-white/5 px-4 py-4">
          <ChatInput
            placeholder={currentStep.placeholder || "Type your response…"}
            onSubmit={handleTextResponse}
            disabled={isTyping}
          />
        </div>
      )}
    </div>
  );
}/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'

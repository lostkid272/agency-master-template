export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: number;
  options?: string[];
  multiSelect?: boolean;
  selectedOptions?: string[];
  customInput?: boolean;
  inputPlaceholder?: string;
}

export interface ChatStep {
  id: string;
  message: string;
  field: string;
  type: "text" | "multi-select" | "single-select" | "text-area";
  options?: string[];
  multiSelect?: boolean;
  placeholder?: string;
  skipIfAnswered?: boolean;
}
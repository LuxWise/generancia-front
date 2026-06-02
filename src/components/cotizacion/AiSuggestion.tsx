import { Sparkles } from "lucide-react";

interface AiSuggestionProps {
  message: string;
}

export function AiSuggestion({ message }: AiSuggestionProps) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-border-default bg-bg-surface px-4 py-3">
      <Sparkles size={18} className="shrink-0 text-accent-blue" />
      <span className="font-body text-xs text-text-secondary">{message}</span>
    </div>
  );
}

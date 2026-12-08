"use client";

import { useEffect, useRef } from "react";
import { ArrowUp, Check, ChevronDown, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { chatModels } from "@/lib/mock-data";
import type { ChatModel } from "@/lib/chat-store";

export function ChatComposer({
  value,
  onChange,
  onSend,
  onStop,
  generating,
  model,
  onModelChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  onStop: () => void;
  generating: boolean;
  model: ChatModel;
  onModelChange: (m: ChatModel) => void;
  placeholder: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  // Auto-grow the textarea up to a max height
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  return (
    <div className="rounded-3xl border bg-card p-3 shadow-sm transition-colors focus-within:border-primary/50">
      <textarea
        ref={ref}
        rows={1}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (value.trim() && !generating) onSend();
          }
        }}
        className="block max-h-[200px] w-full resize-none bg-transparent px-2 py-1.5 text-base outline-none placeholder:text-muted-foreground"
      />

      <div className="mt-2 flex items-center justify-end gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 rounded-lg font-medium normal-case tracking-normal text-muted-foreground"
            >
              {model.name}
              <ChevronDown className="size-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="end" className="w-64">
            <DropdownMenuLabel>Choose a model</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {chatModels.map((m) => (
              <DropdownMenuItem key={m.id} onSelect={() => onModelChange(m)}>
                <div className="flex-1">
                  <p className="text-sm">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.provider}</p>
                </div>
                {m.id === model.id && <Check className="size-4" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {generating ? (
          <Button
            size="icon"
            aria-label="Stop generating"
            onClick={onStop}
            className="size-9 rounded-full"
          >
            <Square className="size-3.5 fill-current" />
          </Button>
        ) : (
          <Button
            size="icon"
            aria-label="Send message"
            disabled={!value.trim()}
            onClick={onSend}
            className="bg-brand-gradient size-9 rounded-full text-white hover:opacity-90"
          >
            <ArrowUp className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

import { Volume2 } from "lucide-react"
import { cn } from "@/lib/utils"

export interface WordCardProps {
  /** The word being learned */
  term: string
  /** Phonetic spelling, shown in mono */
  phonetic?: string
  /** Part of speech, e.g. "adjective" */
  pos?: string
  /** The translation / definition */
  translation: string
  /** Language pairing label, e.g. "EN → DE" */
  pair?: string
  className?: string
}

/**
 * The signature vocabulary motif used across the landing page — a flashcard
 * showing a term, its phonetic spelling and its translation. Styled like a
 * dictionary entry to keep the whole site feeling "word-focused".
 */
export function WordCard({ term, phonetic, pos, translation, pair, className }: WordCardProps) {
  return (
    <div className={cn("glass w-full p-5", className)}>
      <div className="flex items-center justify-between">
        {pair ? (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/80">{pair}</span>
        ) : (
          <span />
        )}
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
          <Volume2 className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-2xl font-semibold text-white">{term}</span>
        {pos && <span className="text-xs italic text-gray-500">{pos}</span>}
      </div>

      {phonetic && <p className="mt-1 font-mono text-xs text-gray-500">{phonetic}</p>}

      <div className="mt-3 border-t border-white/[0.06] pt-3">
        <p className="text-sm text-gray-300">{translation}</p>
      </div>
    </div>
  )
}

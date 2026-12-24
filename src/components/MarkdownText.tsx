import type { ReactNode } from "react";

type MarkdownTextProps = {
  text: string;
};

/**
 * Renders the inline-Markdown subset used by blog JSON:
 * links, bold text, and italic text.
 */
export function MarkdownText({ text }: MarkdownTextProps) {
  const pattern = /(\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^)\s]*)\)|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const isExternal = match[3].startsWith("http");
      nodes.push(
        <a
          key={`link-${match.index}`}
          href={match[3]}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="font-semibold text-[color:var(--forest)] underline decoration-[color:var(--gold)] underline-offset-4 hover:text-[color:var(--forest-deep)]"
        >
          {match[2]}
        </a>
      );
    } else if (match[4]) {
      nodes.push(<strong key={`bold-${match.index}`}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(<em key={`italic-${match.index}`}>{match[5]}</em>);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}

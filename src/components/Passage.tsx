import { useQuery } from "@tanstack/react-query";

import { bookQuery, parseRef, versesOf } from "@/lib/bible";
import { cn } from "@/lib/utils";

interface PassageProps {
  refText: string;
  /** Show verse numbers; off for a single quoted verse. */
  numbered?: boolean;
  className?: string;
}

/** The King James text of a reference such as "John 3:16-17". */
export function Passage({ refText, numbered = false, className }: PassageProps) {
  const ref = parseRef(refText);
  const { data, isError } = useQuery({ ...bookQuery(ref?.book.id ?? ""), enabled: ref !== null });

  if (!ref || isError) {
    return <p className="text-muted-foreground">This passage could not be loaded.</p>;
  }
  if (!data) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Loading passage">
        <div className="h-5 w-full animate-pulse rounded-sm bg-muted" />
        <div className="h-5 w-4/5 animate-pulse rounded-sm bg-muted" />
      </div>
    );
  }

  return (
    <p className={cn("text-pretty", className)}>
      {versesOf(data, ref).map((verse) => (
        <span key={verse.number}>
          {numbered && (
            <sup className="mr-1 font-serif text-[0.6em] font-medium text-gold">{verse.number}</sup>
          )}
          {verse.text}{" "}
        </span>
      ))}
    </p>
  );
}

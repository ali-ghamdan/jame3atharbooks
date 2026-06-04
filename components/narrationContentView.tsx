import getNarrator from "@/lib/getNarrator";
import narratorColor from "@/lib/narratorColor";
import parseNarrationContent, {
  ContentSegment,
} from "@/lib/parseNarrationContent";
import { useEffect, useState } from "react";
import { NarratorType } from "./narratorCardView";
import { Text } from "./ui/text";

interface InlineSegmentProps {
  segment: ContentSegment;
  fontSize: number;
  onNarratorPress: (id: number) => void;
}

function InlineSegment({
  segment,
  onNarratorPress,
  fontSize = 16,
}: InlineSegmentProps) {
  const [narrator, setNarrator] = useState<NarratorType>();
  const rawyId = segment.type === "rawy" ? segment.id : undefined;

  useEffect(() => {
    let cancelled = false;
    if (rawyId !== undefined) {
      getNarrator(rawyId).then((narrator) => {
        if (!cancelled) setNarrator(narrator);
      });
    }
    return () => { cancelled = true; };
  }, [rawyId]);

  switch (segment.type) {
    case "rawy":
      return (
        <Text
          className="font-extrabold"
          style={{
            fontSize,
            lineHeight: fontSize * 2,
            color: narratorColor(narrator?.rotba || "") ?? undefined,
          }}
          onPress={() => onNarratorPress(segment.id)}
        >
          {segment.name}
        </Text>
      );
    case "matn":
      return (
        <Text
          variant={"large"}
          className="font-bold"
          style={{ fontSize, lineHeight: fontSize * 2 }}
        >
          {segment.content}
        </Text>
      );
    default:
      return (
        <Text style={{ fontSize, lineHeight: fontSize * 2 }}>
          {segment.content}
        </Text>
      );
  }
}

interface NarrationContentProps {
  content: string;
  fontSize: number;
  onNarratorPress: (id: number) => void;
}

export function NarrationContent({
  content,
  fontSize,
  onNarratorPress,
}: NarrationContentProps) {
  const segments = parseNarrationContent(content);

  return (
    <Text style={{ fontSize }}>
      {segments.map((segment, i) => (
        <InlineSegment
          key={i}
          segment={segment}
          fontSize={fontSize}
          onNarratorPress={onNarratorPress}
        />
      ))}
    </Text>
  );
}

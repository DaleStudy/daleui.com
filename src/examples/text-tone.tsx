import { HStack, Text, VStack } from "daleui";

const tones = [
  "neutral",
  "brand",
  "danger",
  "warning",
  "success",
  "info",
] as const;

export default function TextTone() {
  return (
    <VStack align="left" gap="8">
      {tones.map((tone) => (
        <HStack key={tone} gap="16">
          <Text tone={tone}>{tone}</Text>
          <Text tone={tone} muted>
            {tone} muted
          </Text>
        </HStack>
      ))}
    </VStack>
  );
}

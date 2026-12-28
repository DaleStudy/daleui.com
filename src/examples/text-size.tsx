import { Text, VStack } from "daleui";

export default function TextSize() {
  return (
    <VStack align="left" gap="8">
      <Text size="xs" weight="medium">
        xs · medium — 캡션
      </Text>
      <Text size="sm">sm · normal — 보조 본문</Text>
      <Text size="md">md · normal — 본문</Text>
      <Text size="md" weight="semibold">
        md · semibold — 강조 라벨
      </Text>
      <Text size="lg" weight="medium">
        lg · medium — 큰 라벨
      </Text>
    </VStack>
  );
}

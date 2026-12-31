import { Button, HStack, Text } from "daleui";

export default function HStackJustify() {
  return (
    <HStack justify="between" gap="16">
      <Text>변경 사항 3개</Text>
      <HStack gap="8">
        <Button variant="outline" tone="neutral">
          취소
        </Button>
        <Button variant="solid" tone="brand">
          저장
        </Button>
      </HStack>
    </HStack>
  );
}

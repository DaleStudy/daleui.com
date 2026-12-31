import { Button, HStack } from "daleui";

export default function HStackReversed() {
  return (
    <HStack reversed gap="8">
      <Button variant="solid" tone="brand">
        저장
      </Button>
      <Button variant="outline" tone="neutral">
        취소
      </Button>
    </HStack>
  );
}

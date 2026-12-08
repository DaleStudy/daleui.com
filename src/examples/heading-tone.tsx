import { Heading, VStack } from "daleui";

export default function HeadingTone() {
  return (
    <VStack align="stretch" gap="12">
      <Heading level={3} size={4}>
        neutral — 대부분의 제목
      </Heading>
      <Heading level={3} size={4} tone="brand">
        brand — 한 화면에서 가장 강조할 제목
      </Heading>
    </VStack>
  );
}

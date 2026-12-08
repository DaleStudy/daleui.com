import { Heading, VStack } from "daleui";

export default function HeadingTone() {
  return (
    <VStack align="stretch" gap="12">
      <Heading level={3} size={4}>
        neutral — 기본 색조
      </Heading>
      <Heading level={3} size={4} tone="brand">
        brand — 브랜드 색조
      </Heading>
    </VStack>
  );
}

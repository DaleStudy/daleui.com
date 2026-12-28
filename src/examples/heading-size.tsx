import { Heading, VStack } from "daleui";

const sizes = [1, 2, 3, 4, 5] as const;

export default function HeadingSize() {
  return (
    <VStack align="stretch" gap="16">
      {sizes.map((size) => (
        <Heading key={size} level={3} size={size}>
          size {size} · 주간 리포트
        </Heading>
      ))}
    </VStack>
  );
}

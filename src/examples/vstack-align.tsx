import { Button, Heading, Text, VStack } from "daleui";

export default function VStackAlign() {
  return (
    <VStack gap="12">
      <Heading level={3}>아직 프로젝트가 없습니다</Heading>
      <Text as="p" muted>
        첫 프로젝트를 만들면 여기에 표시됩니다.
      </Text>
      <Button variant="solid" tone="brand">
        프로젝트 만들기
      </Button>
    </VStack>
  );
}

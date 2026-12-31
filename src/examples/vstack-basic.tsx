import { Heading, Text, VStack } from "daleui";

export default function VStackBasic() {
  return (
    <VStack align="stretch" gap="8">
      <Heading level={3}>주간 리포트</Heading>
      <Text as="p" muted>
        지난 7일간의 변화를 모았습니다.
      </Text>
    </VStack>
  );
}

import { Text, VStack } from "daleui";

export default function TextAs() {
  return (
    <VStack align="stretch" gap="8">
      <Text as="p">
        결제는 <Text as="strong">매월 1일</Text>에 자동으로 이뤄집니다. 해지는{" "}
        <Text as="em">결제일 전날까지</Text> 할 수 있습니다.
      </Text>
      <Text as="small" muted>
        부가세가 포함된 금액입니다.
      </Text>
    </VStack>
  );
}

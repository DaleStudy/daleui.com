import { Divider, Text, VStack } from "daleui";

export default function DividerBasic() {
  return (
    <VStack align="stretch" gap="16">
      <Text as="p">결제 정보</Text>
      <Divider />
      <Text as="p">배송 정보</Text>
    </VStack>
  );
}

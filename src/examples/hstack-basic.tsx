import { HStack, Icon, Text } from "daleui";

export default function HStackBasic() {
  return (
    <HStack gap="8">
      <Icon name="check" tone="success" />
      <Text>저장했습니다</Text>
    </HStack>
  );
}

import { Divider, HStack, Text } from "daleui";

export default function DividerVertical() {
  return (
    <HStack gap="12">
      <Text>게시글 128</Text>
      <Divider orientation="vertical" />
      <Text>팔로워 2,304</Text>
      <Divider orientation="vertical" />
      <Text>팔로잉 87</Text>
    </HStack>
  );
}

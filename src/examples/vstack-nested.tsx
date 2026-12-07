import { Avatar, HStack, Tag, Text, VStack } from "daleui";

const members = [
  { name: "서달레", role: "관리자" },
  { name: "김하늘", role: "멤버" },
  { name: "이바다", role: "멤버" },
];

export default function VStackNested() {
  return (
    <VStack align="stretch" gap="12">
      {members.map((member) => (
        <HStack key={member.name} justify="between" gap="16">
          <HStack gap="8">
            <Avatar name={member.name} size="sm" aria-hidden />
            <Text>{member.name}</Text>
          </HStack>
          <Tag>{member.role}</Tag>
        </HStack>
      ))}
    </VStack>
  );
}

import { Label, TextInput, VStack } from "daleui";

export default function LabelTone() {
  return (
    <VStack align="stretch" gap="24">
      <Label labelText="이메일" tone="neutral">
        <TextInput defaultValue="dale@example.com" />
      </Label>
      <Label labelText="이메일" tone="danger">
        <TextInput defaultValue="dale@" invalid />
      </Label>
    </VStack>
  );
}

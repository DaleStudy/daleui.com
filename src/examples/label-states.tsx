import { Label, TextInput, VStack } from "daleui";

export default function LabelStates() {
  return (
    <VStack align="stretch" gap="24">
      <Label labelText="이름" required>
        <TextInput placeholder="달레" required />
      </Label>
      <Label labelText="아이디" disabled>
        <TextInput defaultValue="dale" disabled />
      </Label>
      <Label labelText="초대 코드" required disabled>
        <TextInput defaultValue="DALE-2026" required disabled />
      </Label>
    </VStack>
  );
}

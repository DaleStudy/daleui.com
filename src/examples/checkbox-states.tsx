import { Checkbox, VStack } from "daleui";

export default function CheckboxStates() {
  return (
    <VStack align="left" gap="8">
      <Checkbox label="brand (기본)" defaultChecked />
      <Checkbox label="neutral" tone="neutral" defaultChecked />
      <Checkbox label="disabled" disabled />
      <Checkbox label="disabled + 체크됨" disabled defaultChecked />
      <Checkbox label="readOnly" readOnly defaultChecked />
      <Checkbox label="invalid" invalid />
      <Checkbox label="invalid + 체크됨" invalid defaultChecked />
    </VStack>
  );
}

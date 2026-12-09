import { Label, TextInput } from "daleui";

export default function LabelBasic() {
  return (
    <Label labelText="이메일" required>
      <TextInput placeholder="dale@example.com" required />
    </Label>
  );
}

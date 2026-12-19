import { TextInput } from "daleui";

export default function TextInputBasic() {
  return (
    <TextInput
      name="email"
      label="이메일"
      placeholder="dale@example.com"
      helperText="새 소식을 한 달에 한 번 보내드립니다."
      required
    />
  );
}

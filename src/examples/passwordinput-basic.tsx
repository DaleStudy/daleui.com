import { PasswordInput } from "daleui";

export default function PasswordInputBasic() {
  return (
    <PasswordInput
      name="password"
      label="비밀번호"
      placeholder="8자 이상 입력하세요"
      required
    />
  );
}

import { PasswordInput, VStack } from "daleui";

export default function PasswordInputStates() {
  return (
    <VStack align="left" gap="16">
      <PasswordInput name="disabled" label="비활성화" disabled />
      <PasswordInput
        name="readonly"
        label="읽기 전용"
        defaultValue="dale1234"
        readOnly
      />
      <PasswordInput
        name="invalid"
        label="오류"
        defaultValue="dale"
        invalid
        errorMessage="비밀번호는 8자 이상이어야 합니다."
      />
    </VStack>
  );
}

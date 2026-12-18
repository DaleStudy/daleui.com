import { TextInput, VStack } from "daleui";

export default function TextInputStates() {
  return (
    <VStack align="left" gap="16">
      <TextInput
        name="coupon"
        label="쿠폰 코드"
        placeholder="쿠폰이 없는 상품입니다"
        disabled
      />
      <TextInput
        name="email"
        label="가입 이메일"
        defaultValue="dale@example.com"
        helperText="가입 이메일은 바꿀 수 없습니다."
        readOnly
      />
      <TextInput
        name="phone"
        label="전화번호"
        defaultValue="010-1234"
        invalid
        errorMessage="전화번호 뒷자리를 마저 입력해주세요."
      />
    </VStack>
  );
}

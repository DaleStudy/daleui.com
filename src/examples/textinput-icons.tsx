import { TextInput, VStack } from "daleui";

export default function TextInputIcons() {
  return (
    <VStack align="left" gap="16">
      <TextInput
        name="query"
        type="search"
        aria-label="문서 검색"
        placeholder="문서 검색"
        leadingIcon="search"
      />
      <TextInput
        name="nickname"
        label="닉네임"
        defaultValue="달레"
        trailingIcon="check"
        helperText="사용할 수 있는 닉네임입니다."
      />
    </VStack>
  );
}

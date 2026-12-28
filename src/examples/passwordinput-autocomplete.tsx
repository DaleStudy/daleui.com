import { Button, PasswordInput, TextInput, VStack } from "daleui";

export default function PasswordInputAutocomplete() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <VStack align="left" gap="16">
        <TextInput
          name="email"
          type="email"
          autoComplete="username"
          label="이메일"
        />
        <PasswordInput
          name="password"
          autoComplete="current-password"
          label="비밀번호"
          placeholder=""
        />
        <Button type="submit">로그인</Button>
      </VStack>
    </form>
  );
}

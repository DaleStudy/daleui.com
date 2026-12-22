import { type FormEvent, useRef, useState } from "react";
import { Button, TextInput, VStack } from "daleui";

function validateEmail(email: string) {
  if (email === "") return "이메일을 입력해주세요.";
  if (!email.includes("@")) return "이메일에 @가 빠졌습니다.";
  return undefined;
}

export default function TextInputValidation() {
  const [email, setEmail] = useState("");
  const [checked, setChecked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const error = validateEmail(email);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked(true);

    if (error) {
      inputRef.current?.focus();
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <VStack align="left" gap="16">
        <TextInput
          ref={inputRef}
          name="email"
          type="email"
          autoComplete="email"
          label="이메일"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={() => setChecked(true)}
          helperText="로그인할 때 쓰는 주소를 적어주세요."
          invalid={checked && !!error}
          errorMessage={error}
        />
        <Button type="submit">다음</Button>
      </VStack>
    </form>
  );
}

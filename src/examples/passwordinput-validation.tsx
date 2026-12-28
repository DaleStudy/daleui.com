import { type FormEvent, useRef, useState } from "react";
import { Button, PasswordInput, VStack } from "daleui";

function validatePassword(password: string) {
  if (password === "") return "비밀번호를 입력해주세요.";
  if (password.length < 8) return "비밀번호는 8자 이상이어야 합니다.";
  if (!/\d/.test(password)) return "비밀번호에 숫자를 하나 이상 넣어주세요.";
  return undefined;
}

export default function PasswordInputValidation() {
  const [password, setPassword] = useState("");
  const [checked, setChecked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const error = validatePassword(password);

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
        <PasswordInput
          ref={inputRef}
          name="password"
          autoComplete="new-password"
          label="새 비밀번호"
          placeholder=""
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          helperText="8자 이상, 숫자를 하나 이상 넣습니다."
          invalid={checked && !!error}
          errorMessage={error}
        />
        <Button type="submit">가입하기</Button>
      </VStack>
    </form>
  );
}

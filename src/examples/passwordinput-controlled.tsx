import { useState } from "react";
import { PasswordInput } from "daleui";

export default function PasswordInputControlled() {
  const [password, setPassword] = useState("");

  return (
    <PasswordInput
      name="password"
      label="비밀번호"
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      helperText={`8자 이상 입력합니다. 지금 ${password.length}자입니다.`}
    />
  );
}

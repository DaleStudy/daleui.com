import { type FormEvent, useState } from "react";
import { Button, Checkbox, VStack } from "daleui";

export default function CheckboxError() {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <VStack align="left" gap="16">
        <Checkbox
          name="terms"
          label="이용약관에 동의합니다"
          required
          checked={agreed}
          onChange={setAgreed}
          helperText="동의하지 않으면 가입할 수 없습니다."
          invalid={submitted && !agreed}
          errorMessage="이용약관에 동의해주세요."
        />
        <Button type="submit">가입하기</Button>
      </VStack>
    </form>
  );
}

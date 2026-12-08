import { type FormEvent, useRef, useState } from "react";
import { Button, CheckboxGroup, VStack } from "daleui";

export default function CheckboxGroupValidation() {
  const [values, setValues] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (values.length === 0) {
      groupRef.current?.querySelector("input")?.focus();
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <VStack align="left" gap="16">
        <CheckboxGroup
          ref={groupRef}
          name="interests"
          label="관심 분야"
          required
          values={values}
          onChange={setValues}
          helperText="고른 분야의 소식을 메일로 보내드립니다."
          invalid={submitted && values.length === 0}
          errorMessage="관심 분야를 하나 이상 골라주세요."
        >
          <CheckboxGroup.Item value="frontend">프론트엔드</CheckboxGroup.Item>
          <CheckboxGroup.Item value="backend">백엔드</CheckboxGroup.Item>
          <CheckboxGroup.Item value="design">디자인</CheckboxGroup.Item>
        </CheckboxGroup>
        <Button type="submit">구독하기</Button>
      </VStack>
    </form>
  );
}

import { type FormEvent, useRef, useState } from "react";
import { Button, RadioGroup, VStack } from "daleui";

export default function RadioGroupValidation() {
  const [value, setValue] = useState("");
  const [failed, setFailed] = useState(false);
  const firstItemRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailed(value === "");

    if (value === "") {
      firstItemRef.current?.focus();
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <VStack align="left" gap="16">
        <RadioGroup
          name="shipping"
          label="배송 방법"
          required
          value={value}
          onChange={setValue}
          helperText="방법에 따라 배송비가 달라집니다."
          invalid={failed && value === ""}
          errorMessage="배송 방법을 골라주세요."
        >
          <RadioGroup.Item ref={firstItemRef} value="standard">
            일반 배송
          </RadioGroup.Item>
          <RadioGroup.Item value="express">빠른 배송</RadioGroup.Item>
          <RadioGroup.Item value="pickup">매장 수령</RadioGroup.Item>
        </RadioGroup>
        <Button type="submit">주문하기</Button>
      </VStack>
    </form>
  );
}

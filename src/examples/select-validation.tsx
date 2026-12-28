import { type FormEvent, useRef, useState } from "react";
import { Button, Select, VStack } from "daleui";

export default function SelectValidation() {
  const [country, setCountry] = useState("");
  const [checked, setChecked] = useState(false);
  const selectRef = useRef<HTMLSelectElement>(null);
  const error = country === "" ? "국가를 선택해주세요." : undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked(true);

    if (error) {
      selectRef.current?.focus();
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <VStack align="left" gap="16">
        <Select
          ref={selectRef}
          name="country"
          label="국가"
          placeholder="국가를 선택하세요"
          required
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          onBlur={() => setChecked(true)}
          helperText="배송비를 계산하는 데 씁니다."
          invalid={checked && !!error}
          errorMessage={error}
        >
          <option value="kr">대한민국</option>
          <option value="jp">일본</option>
          <option value="us">미국</option>
        </Select>
        <Button type="submit">다음</Button>
      </VStack>
    </form>
  );
}

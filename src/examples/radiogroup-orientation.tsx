import { RadioGroup } from "daleui";

export default function RadioGroupOrientation() {
  return (
    <RadioGroup
      name="delivery-time"
      label="배송 시간대"
      hint="(평일 기준)"
      orientation="horizontal"
      defaultValue="morning"
    >
      <RadioGroup.Item value="morning">오전</RadioGroup.Item>
      <RadioGroup.Item value="afternoon">오후</RadioGroup.Item>
      <RadioGroup.Item value="evening" disabled>
        저녁 (마감)
      </RadioGroup.Item>
    </RadioGroup>
  );
}

import { RadioGroup } from "daleui";

export default function RadioGroupBasic() {
  return (
    <RadioGroup name="fruits" label="가장 좋아하는 과일을 고르세요">
      <RadioGroup.Item value="apple">사과</RadioGroup.Item>
      <RadioGroup.Item value="banana">바나나</RadioGroup.Item>
      <RadioGroup.Item value="orange">오렌지</RadioGroup.Item>
    </RadioGroup>
  );
}

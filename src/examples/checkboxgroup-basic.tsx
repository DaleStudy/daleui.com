import { CheckboxGroup } from "daleui";

export default function CheckboxGroupBasic() {
  return (
    <CheckboxGroup name="fruits" label="좋아하는 과일을 모두 고르세요">
      <CheckboxGroup.Item value="apple">사과</CheckboxGroup.Item>
      <CheckboxGroup.Item value="banana">바나나</CheckboxGroup.Item>
      <CheckboxGroup.Item value="orange">오렌지</CheckboxGroup.Item>
    </CheckboxGroup>
  );
}

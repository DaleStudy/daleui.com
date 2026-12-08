import { useState } from "react";
import { CheckboxGroup, Text, VStack } from "daleui";

const FRUITS = [
  { value: "apple", label: "사과" },
  { value: "banana", label: "바나나" },
  { value: "orange", label: "오렌지" },
];

export default function CheckboxGroupControlled() {
  const [values, setValues] = useState(["apple"]);

  const selected = FRUITS.filter((fruit) => values.includes(fruit.value))
    .map((fruit) => fruit.label)
    .join(", ");

  return (
    <VStack align="left" gap="16">
      <CheckboxGroup
        name="fruits"
        label="좋아하는 과일을 모두 고르세요"
        values={values}
        onChange={setValues}
      >
        {FRUITS.map((fruit) => (
          <CheckboxGroup.Item key={fruit.value} value={fruit.value}>
            {fruit.label}
          </CheckboxGroup.Item>
        ))}
      </CheckboxGroup>
      <Text>
        {values.length}개 선택: {selected || "없음"}
      </Text>
    </VStack>
  );
}

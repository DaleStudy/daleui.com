import { useState } from "react";
import { RadioGroup, Text, VStack } from "daleui";

const PLANS = [
  { value: "free", label: "무료", price: "0원" },
  { value: "pro", label: "프로", price: "월 9,900원" },
  { value: "team", label: "팀", price: "월 29,000원" },
];

export default function RadioGroupControlled() {
  const [value, setValue] = useState("free");

  const selected = PLANS.find((plan) => plan.value === value);

  return (
    <VStack align="left" gap="16">
      <RadioGroup name="plan" label="요금제" value={value} onChange={setValue}>
        {PLANS.map((plan) => (
          <RadioGroup.Item key={plan.value} value={plan.value}>
            {plan.label}
          </RadioGroup.Item>
        ))}
      </RadioGroup>
      <Text>
        {selected?.label} 요금제: {selected?.price}
      </Text>
    </VStack>
  );
}

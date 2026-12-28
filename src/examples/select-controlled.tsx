import { useState } from "react";
import { Select, Text, VStack } from "daleui";

const SHIPPING_FEES: Record<string, string> = {
  kr: "무료",
  jp: "8,000원",
  us: "15,000원",
};

export default function SelectControlled() {
  const [country, setCountry] = useState("");

  return (
    <VStack align="left" gap="12">
      <Select
        name="country"
        label="배송 국가"
        placeholder="국가를 선택하세요"
        value={country}
        onChange={(event) => setCountry(event.target.value)}
      >
        <option value="kr">대한민국</option>
        <option value="jp">일본</option>
        <option value="us">미국</option>
      </Select>
      <Text>
        {country
          ? `배송비는 ${SHIPPING_FEES[country]}입니다.`
          : "국가를 고르면 배송비가 표시됩니다."}
      </Text>
    </VStack>
  );
}

import { Select, VStack } from "daleui";

export default function SelectStates() {
  return (
    <VStack align="left" gap="16">
      <Select
        name="size"
        label="사이즈"
        placeholder="색상을 먼저 선택하세요"
        disabled
      >
        <option value="m">M</option>
        <option value="l">L</option>
      </Select>
      <Select
        name="plan"
        label="요금제"
        defaultValue="team"
        helperText="요금제는 결제 설정에서 바꿀 수 있습니다."
        readOnly
      >
        <option value="personal">개인</option>
        <option value="team">팀</option>
      </Select>
      <Select
        name="bank"
        label="환불 받을 은행"
        placeholder="은행을 선택하세요"
        invalid
        errorMessage="환불 받을 은행을 선택해주세요."
      >
        <option value="kb">국민은행</option>
        <option value="shinhan">신한은행</option>
      </Select>
    </VStack>
  );
}

import { Select } from "daleui";

export default function SelectBasic() {
  return (
    <Select name="country" label="국가" placeholder="국가를 선택하세요">
      <option value="kr">대한민국</option>
      <option value="jp">일본</option>
      <option value="us">미국</option>
    </Select>
  );
}

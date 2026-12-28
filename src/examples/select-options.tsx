import { Select } from "daleui";

export default function SelectOptions() {
  return (
    <Select name="city" label="도시" placeholder="도시를 선택하세요">
      <optgroup label="대한민국">
        <option value="seoul">서울</option>
        <option value="busan">부산</option>
      </optgroup>
      <optgroup label="일본">
        <option value="tokyo">도쿄</option>
        <option value="osaka">오사카</option>
        <option value="sapporo" disabled>
          삿포로 (준비 중)
        </option>
      </optgroup>
    </Select>
  );
}

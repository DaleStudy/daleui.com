import { Select } from "daleui";

export default function SelectClear() {
  return (
    <Select
      name="category"
      label="카테고리"
      placeholder="전체 카테고리"
      defaultValue="design"
      clearButtonName="카테고리 선택 지우기"
      helperText="고르지 않으면 모든 카테고리의 글이 보입니다."
    >
      <option value="design">디자인</option>
      <option value="frontend">프론트엔드</option>
      <option value="a11y">접근성</option>
    </Select>
  );
}

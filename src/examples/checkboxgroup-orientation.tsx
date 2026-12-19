import { CheckboxGroup } from "daleui";

export default function CheckboxGroupOrientation() {
  return (
    <CheckboxGroup
      name="notifications"
      label="알림 받을 방법"
      orientation="horizontal"
      defaultValues={["email"]}
    >
      <CheckboxGroup.Item value="email">이메일</CheckboxGroup.Item>
      <CheckboxGroup.Item value="push">앱 푸시</CheckboxGroup.Item>
      <CheckboxGroup.Item value="sms" disabled>
        문자 (준비 중)
      </CheckboxGroup.Item>
    </CheckboxGroup>
  );
}

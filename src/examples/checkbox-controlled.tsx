import { useState } from "react";
import { Button, Checkbox, VStack } from "daleui";

export default function CheckboxControlled() {
  const [agreed, setAgreed] = useState(false);

  return (
    <VStack align="left" gap="16">
      <Checkbox
        name="terms"
        label="이용약관에 동의합니다"
        checked={agreed}
        onChange={setAgreed}
      />
      <Button disabled={!agreed}>가입하기</Button>
    </VStack>
  );
}

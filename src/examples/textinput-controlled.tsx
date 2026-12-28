import { useState } from "react";
import { Text, TextInput, VStack } from "daleui";

export default function TextInputControlled() {
  const [nickname, setNickname] = useState("");

  return (
    <VStack align="left" gap="12">
      <TextInput
        name="nickname"
        label="닉네임"
        value={nickname}
        onChange={(event) => setNickname(event.target.value)}
      />
      <Text>
        {nickname
          ? `${nickname}님, 반갑습니다.`
          : "닉네임을 입력하면 인사말이 바뀝니다."}
      </Text>
    </VStack>
  );
}

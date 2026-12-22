import { Box, HStack, Heading } from "daleui";

export default function HeadingWordBreak() {
  return (
    <HStack align="top" gap="24">
      <Box width="200px">
        <Heading level={3} size={4} wordBreak="eng">
          디자인 시스템으로 일관된 화면을 만듭니다
        </Heading>
      </Box>
      <Box width="200px">
        <Heading level={3} size={4} wordBreak="cjk">
          디자인 시스템으로 일관된 화면을 만듭니다
        </Heading>
      </Box>
    </HStack>
  );
}

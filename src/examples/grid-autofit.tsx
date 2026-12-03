import { Card, Grid, Text, VStack } from "daleui";

export default function GridAutoFit() {
  return (
    <VStack align="stretch" gap="16">
      <Text muted>
        auto-fill — 들어갈 수 있는 만큼 열을 만들고 빈 열은 그대로 둡니다
      </Text>
      <Grid gridTemplateColumns="repeat(auto-fill, minmax(180px, 1fr))" gap="8">
        <Card outline>
          <Card.Body>
            <Text>항목 하나</Text>
          </Card.Body>
        </Card>
      </Grid>
      <Text muted>auto-fit — 빈 열을 접어 남은 항목이 한 줄을 채웁니다</Text>
      <Grid gridTemplateColumns="repeat(auto-fit, minmax(180px, 1fr))" gap="8">
        <Card outline>
          <Card.Body>
            <Text>항목 하나</Text>
          </Card.Body>
        </Card>
      </Grid>
    </VStack>
  );
}

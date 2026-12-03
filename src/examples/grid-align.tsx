import { Card, Grid, Text, VStack } from "daleui";

export default function GridAlign() {
  return (
    <VStack align="stretch" gap="16">
      <Text muted>
        기본값 stretch — 자식이 칸을 가득 채워 크기가 서로 같습니다
      </Text>
      <Grid
        gridTemplateColumns="repeat(3, 1fr)"
        gridTemplateRows="140px"
        gap="8"
      >
        <Card outline>
          <Card.Body>
            <Text>하나</Text>
          </Card.Body>
        </Card>
        <Card outline>
          <Card.Body>
            <Text>둘</Text>
          </Card.Body>
        </Card>
        <Card outline>
          <Card.Body>
            <Text>셋</Text>
          </Card.Body>
        </Card>
      </Grid>
      <Text muted>
        center — 자식이 내용 크기로 줄어들어 칸 가운데에 놓입니다
      </Text>
      <Grid
        gridTemplateColumns="repeat(3, 1fr)"
        gridTemplateRows="140px"
        justifyItems="center"
        alignItems="center"
        gap="8"
      >
        <Card outline>
          <Card.Body>
            <Text>하나</Text>
          </Card.Body>
        </Card>
        <Card outline>
          <Card.Body>
            <Text>둘</Text>
          </Card.Body>
        </Card>
        <Card outline>
          <Card.Body>
            <Text>셋</Text>
          </Card.Body>
        </Card>
      </Grid>
    </VStack>
  );
}

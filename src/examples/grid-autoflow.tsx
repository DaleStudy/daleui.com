import { Card, Grid, Text } from "daleui";

const groups = [
  "레이아웃",
  "타이포그래피",
  "폼",
  "피드백",
  "내비게이션",
  "데이터 표시",
];

export default function GridAutoFlow() {
  return (
    <Grid autoFlow="column" gridTemplateRows="repeat(2, auto)" gap="8">
      {groups.map((name) => (
        <Card key={name} outline>
          <Card.Body>
            <Text>{name}</Text>
          </Card.Body>
        </Card>
      ))}
    </Grid>
  );
}

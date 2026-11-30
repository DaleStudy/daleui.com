import { Card, Grid, Text } from "daleui";

export default function GridFr() {
  return (
    <Grid gridTemplateColumns="1fr 2fr" gap="8">
      <Card outline>
        <Card.Body>
          <Text>1fr</Text>
        </Card.Body>
      </Card>
      <Card outline>
        <Card.Body>
          <Text>2fr — 왼쪽 열의 두 배 폭</Text>
        </Card.Body>
      </Card>
    </Grid>
  );
}

import { Card, Grid, Text } from "daleui";

export default function GridJustifyContent() {
  return (
    <Grid
      gridTemplateColumns="repeat(3, 120px)"
      justifyContent="center"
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
  );
}

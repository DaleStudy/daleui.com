import { Card, Grid, GridItem, Text } from "daleui";

export default function GridBasic() {
  return (
    <Grid gridTemplateColumns="repeat(3, 1fr)" gap="16">
      <GridItem gridColumn="span 2">
        <Card outline>
          <Card.Body>
            <Text>두 열을 차지하는 칸</Text>
          </Card.Body>
        </Card>
      </GridItem>
      <Card outline>
        <Card.Body>
          <Text>한 열을 차지하는 칸</Text>
        </Card.Body>
      </Card>
    </Grid>
  );
}

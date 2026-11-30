import { Card, Grid, GridItem, Text } from "daleui";

export default function GridAreas() {
  return (
    <Grid
      areas={[
        ["header", "header"],
        ["sidebar", "main"],
        ["footer", "footer"],
      ]}
      gridTemplateColumns="160px 1fr"
      gap="8"
    >
      <GridItem gridArea="header">
        <Card outline>
          <Card.Body>
            <Text>헤더</Text>
          </Card.Body>
        </Card>
      </GridItem>
      <GridItem gridArea="sidebar">
        <Card outline>
          <Card.Body>
            <Text>사이드바</Text>
          </Card.Body>
        </Card>
      </GridItem>
      <GridItem gridArea="main">
        <Card outline>
          <Card.Body>
            <Text>본문</Text>
          </Card.Body>
        </Card>
      </GridItem>
      <GridItem gridArea="footer">
        <Card outline>
          <Card.Body>
            <Text>푸터</Text>
          </Card.Body>
        </Card>
      </GridItem>
    </Grid>
  );
}

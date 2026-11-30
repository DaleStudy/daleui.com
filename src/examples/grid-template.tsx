import { Card, Grid } from "daleui";

export default function GridTemplate() {
  return (
    <Grid gridTemplateColumns="repeat(auto-fill, minmax(180px, 1fr))" gap="16">
      <Card outline>
        <Card.Body>
          <Card.Title>설치</Card.Title>
          <Card.Description>
            패키지를 받고 스타일을 불러옵니다.
          </Card.Description>
        </Card.Body>
      </Card>
      <Card outline>
        <Card.Body>
          <Card.Title>토큰</Card.Title>
          <Card.Description>색·간격·타이포 스케일을 봅니다.</Card.Description>
        </Card.Body>
      </Card>
      <Card outline>
        <Card.Body>
          <Card.Title>컴포넌트</Card.Title>
          <Card.Description>쓸 수 있는 컴포넌트를 찾습니다.</Card.Description>
        </Card.Body>
      </Card>
      <Card outline>
        <Card.Body>
          <Card.Title>접근성</Card.Title>
          <Card.Description>공통으로 지킬 규칙을 확인합니다.</Card.Description>
        </Card.Body>
      </Card>
    </Grid>
  );
}

import { Grid, Label, TextInput } from "daleui";

export default function LabelHtmlFor() {
  return (
    <Grid gridTemplateColumns="96px 1fr" alignItems="center" gap="16">
      <Label labelText="이름" htmlFor="profile-name" />
      <TextInput id="profile-name" placeholder="달레" />
      <Label labelText="이메일" htmlFor="profile-email" />
      <TextInput id="profile-email" placeholder="dale@example.com" />
    </Grid>
  );
}

import { Divider, Text, VStack } from "daleui";

const styles = [
  { variant: "solid", stroke: "sm" },
  { variant: "solid", stroke: "xs" },
  { variant: "dashed", stroke: "sm" },
  { variant: "dashed", stroke: "xs" },
] as const;

export default function DividerVariant() {
  return (
    <VStack align="stretch" gap="24">
      {styles.map(({ variant, stroke }) => (
        <VStack key={`${variant}-${stroke}`} align="stretch" gap="8">
          <Text muted>
            {variant} · {stroke}
          </Text>
          <Divider variant={variant} stroke={stroke} />
        </VStack>
      ))}
    </VStack>
  );
}

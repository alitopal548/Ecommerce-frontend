import { Box, Button, Container, Group, Text, Title, MantineProvider } from "@mantine/core";
import { shopTheme } from "../app/theme/shoptheme";
export default function ShopLayout() {
  return (
    <MantineProvider theme={shopTheme}>
      <Box>
        <Box py="md" style={{ borderBottom: "1px solid #eee" }}>
          <Container>
            <Group justify="space-between">
              <Text fw={800}>MyStore</Text>
              <Group>
                <Button variant="light">Giriş</Button>
                <Button>Kaydol</Button>
              </Group>
            </Group>
          </Container>
        </Box>

        <Container py="xl">
          <Title order={2}>Kullanıcı Paneli</Title>
          <Text c="dimmed" mt="sm">
            Burası daha canlı/renkli tasarıma uygun olacak.
          </Text>
        </Container>
      </Box>
    </MantineProvider>
  );
}

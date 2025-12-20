import { AppShell, Group, Text, MantineProvider } from "@mantine/core";
import { adminTheme } from "../app/theme/adminTheme";

export default function AdminLayout() {
  return (
    <MantineProvider theme={adminTheme}>
      <AppShell header={{ height: 60 }} navbar={{ width: 260, breakpoint: "sm" }} padding="md">
        <AppShell.Header>
          <Group h="100%" px="md" justify="space-between">
            <Text fw={700}>Admin Panel</Text>
            <Text size="md" c="dimmed">Kurumsal</Text>
          </Group>
        </AppShell.Header>

        <AppShell.Navbar p="md">
          <Text fw={600}>Menü</Text>
          <Text size="sm" c="dimmed">Ürünler / Kategoriler / Users</Text>
        </AppShell.Navbar>

        <AppShell.Main>
          <Text fw={700} size="lg">Admin sayfaları burada</Text>
        </AppShell.Main>
      </AppShell>
    </MantineProvider>
  );
}

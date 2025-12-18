import { AppShell, Group, Text } from "@mantine/core";

export default function AdminLayout() {
  return (
    <AppShell header={{ height: 60 }} navbar={{ width: 260, breakpoint: "sm" }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Text fw={700}>Admin Panel</Text>
          <Text size="sm" c="dimmed">Kurumsal</Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Text fw={600}>Menü</Text>
        <Text size="sm" c="dimmed">Ürünler / Kategoriler / Users</Text>
      </AppShell.Navbar>

      <AppShell.Main>
        <Text fw={700} size="lg">Admin Panel</Text>
      </AppShell.Main>
    </AppShell>
  );
}

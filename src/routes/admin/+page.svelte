<script lang="ts">
  import * as Tabs from '$lib/components/ui/tabs';
  import * as Card from '$lib/components/ui/card';
  import * as Table from '$lib/components/ui/table';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { Button } from '$lib/components/ui/button';
  import { Badge } from '$lib/components/ui/badge';
  import { Input } from '$lib/components/ui/input';
  import { Shield, Users, Activity, Banknote, MoreHorizontal, CheckCircle, Ban, ArrowUpRight, Search, Trophy } from '@lucide/svelte';

  const mockUsers = [
    { id: 'usr_001', name: 'ArteezyFan', role: 'Гравець', steamId: 'STEAM_0:1:1234567', status: 'Активний' },
    { id: 'usr_002', name: 'Офіційний DotaGrid', role: 'Організатор', steamId: 'STEAM_0:1:9999999', status: 'Активний' },
    { id: 'usr_003', name: 'ToxicSpammer', role: 'Гравець', steamId: 'STEAM_0:1:4444444', status: 'Призупинено' },
    { id: 'usr_004', name: 'HackerMan', role: 'Гравець', steamId: 'STEAM_0:1:8888888', status: 'Заблоковано (VAC)' },
    { id: 'usr_005', name: 'NoobMaster69', role: 'Гравець', steamId: 'STEAM_0:1:7777777', status: 'Активний' }
  ];
</script>

<svelte:head>
  <title>Адмін Панель | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-7xl space-y-8">
  <div class="flex items-center gap-4">
    <div class="h-12 w-12 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/50 shadow-[0_0_15px_rgba(var(--color-accent),0.3)]">
        <Shield class="w-6 h-6 text-accent" />
    </div>
    <div>
      <h1 class="text-4xl font-extrabold tracking-tight mb-1 flex items-center gap-3">
        Глобальний Адміністратор
        <Badge variant="outline" class="border-accent text-accent">Суперкористувач [FE-32]</Badge>
      </h1>
      <p class="text-muted-foreground text-lg">Загальносистемна аналітика та розширене керування користувачами.</p>
    </div>
  </div>

  <Tabs.Root value="analytics" class="w-full">
    <Tabs.List class="grid grid-cols-2 w-full md:w-[400px] mb-8 bg-card border border-border/50 h-12 rounded-lg p-1">
      <Tabs.Trigger value="analytics" class="data-[state=active]:bg-accent/20 data-[state=active]:text-accent h-10 rounded font-bold transition-all"><Activity class="w-4 h-4 mr-2"/> Аналітика</Tabs.Trigger>
      <Tabs.Trigger value="users" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-10 rounded font-bold transition-all"><Users class="w-4 h-4 mr-2"/> Користувачі та Ролі</Tabs.Trigger>
    </Tabs.List>

    <!-- Analytics Tab -->
    <Tabs.Content value="analytics" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card.Root class="bg-card border-border/40 shadow-sm border-t-accent border-t-2">
            <Card.Header class="pb-2"><Card.Title class="text-sm font-medium text-muted-foreground uppercase flex items-center gap-2"><Users class="w-4 h-4"/> Всього Реєстрацій</Card.Title></Card.Header>
            <Card.Content><div class="text-3xl font-black text-foreground">12,450</div><p class="text-xs text-accent flex items-center mt-1"><ArrowUpRight class="w-3 h-3 mr-1"/> 12% цього місяця</p></Card.Content>
        </Card.Root>
        <Card.Root class="bg-card border-border/40 shadow-sm border-t-accent border-t-2">
            <Card.Header class="pb-2"><Card.Title class="text-sm font-medium text-muted-foreground uppercase flex items-center gap-2"><Activity class="w-4 h-4"/> Активних Гравців Щодня</Card.Title></Card.Header>
            <Card.Content><div class="text-3xl font-black text-foreground">4,120</div><p class="text-xs text-accent flex items-center mt-1"><ArrowUpRight class="w-3 h-3 mr-1"/> 5% цього місяця</p></Card.Content>
        </Card.Root>
        <Card.Root class="bg-card border-border/40 shadow-sm border-t-primary border-t-2">
            <Card.Header class="pb-2"><Card.Title class="text-sm font-medium text-muted-foreground uppercase flex items-center gap-2"><Trophy class="w-4 h-4"/> Проведено Турнірів</Card.Title></Card.Header>
            <Card.Content><div class="text-3xl font-black text-foreground">84</div></Card.Content>
        </Card.Root>
        <Card.Root class="bg-card border-border/40 shadow-sm border-t-primary border-t-2 bg-primary/5">
            <Card.Header class="pb-2"><Card.Title class="text-sm font-medium text-primary uppercase flex items-center gap-2"><Banknote class="w-4 h-4"/> Загальний Фін. Обсяг</Card.Title></Card.Header>
            <Card.Content><div class="text-3xl font-black text-primary">$1.5M</div></Card.Content>
        </Card.Root>
      </div>
      
      <Card.Root class="bg-card border-border/40 shadow-sm">
        <Card.Header><Card.Title>Візуалізація Метрик Платформи</Card.Title></Card.Header>
        <Card.Content class="h-[300px] flex items-center justify-center border border-dashed border-border/50 rounded-lg bg-secondary/10 mx-6 mb-6">
            <p class="text-muted-foreground italic">Місце для інтерактивних графіків (Chart.js / D3)</p>
        </Card.Content>
      </Card.Root>
    </Tabs.Content>

    <!-- User Management Tab -->
    <Tabs.Content value="users" class="space-y-6">
      <Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
          <Card.Header class="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b border-border/30">
              <div>
                  <Card.Title class="text-2xl">Управління Користувачами</Card.Title>
                  <Card.Description>Керування дозволами, оновлення статусів та синхронізація блокувань VAC.</Card.Description>
              </div>
              <div class="flex gap-3 mt-4 md:mt-0">
                  <div class="relative w-64 hidden sm:block">
                      <Search class="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="text" placeholder="Пошук за Steam ID або Іменем..." class="w-full pl-8 h-10 bg-background/50 border-border/50" />
                  </div>
                  <Button variant="outline" class="font-bold border-accent text-accent hover:bg-accent/10">
                      <CheckCircle class="w-4 h-4 mr-2" />
                      Синхр. VAC-бани
                  </Button>
              </div>
          </Card.Header>
          <Card.Content class="p-0">
            <Table.Root>
                <Table.Header class="bg-secondary/20">
                    <Table.Row class="border-border/30">
                        <Table.Head class="pl-6">ID Корист.</Table.Head>
                        <Table.Head>Ім'я</Table.Head>
                        <Table.Head>Роль</Table.Head>
                        <Table.Head>Steam ID</Table.Head>
                        <Table.Head>Статус</Table.Head>
                        <Table.Head class="text-right pr-6">Дії</Table.Head>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {#each mockUsers as user (user.id)}
                        <Table.Row class="border-border/30 hover:bg-secondary/10">
                            <Table.Cell class="pl-6 font-mono text-xs text-muted-foreground">{user.id}</Table.Cell>
                            <Table.Cell class="font-bold text-foreground">{user.name}</Table.Cell>
                            <Table.Cell>
                                <Badge variant={user.role === 'Організатор' ? 'outline' : 'secondary'} class={user.role === 'Організатор' ? 'text-primary border-primary/50' : ''}>
                                    {user.role}
                                </Badge>
                            </Table.Cell>
                            <Table.Cell class="font-mono text-sm">{user.steamId}</Table.Cell>
                            <Table.Cell>
                                {#if user.status === 'Активний'}
                                    <Badge class="bg-green-500/10 text-green-500 hover:bg-green-500/20 shadow-none border-none">Активний</Badge>
                                {:else if user.status === 'Призупинено'}
                                    <Badge variant="secondary" class="text-orange-400 border-none shadow-none bg-orange-400/10">Призупинено</Badge>
                                {:else}
                                    <Badge variant="destructive" class="bg-red-500/20 text-red-500 hover:bg-red-500/30 border-none shadow-none"><Ban class="w-3 h-3 mr-1"/> {user.status}</Badge>
                                {/if}
                            </Table.Cell>
                            <Table.Cell class="text-right pr-6">
                                <DropdownMenu.Root>
                                    <DropdownMenu.Trigger class="h-8 w-8 rounded-md hover:bg-secondary transition-colors inline-flex items-center justify-center">
                                        <MoreHorizontal class="h-4 w-4" />
                                    </DropdownMenu.Trigger>
                                    <DropdownMenu.Content align="end" class="bg-popover border-border/50 shadow-xl z-50 w-[160px]">
                                        <DropdownMenu.Label>Дії</DropdownMenu.Label>
                                        <DropdownMenu.Separator />
                                        <DropdownMenu.Item class="cursor-pointer">Редагувати Профіль</DropdownMenu.Item>
                                        <DropdownMenu.Item class="cursor-pointer text-orange-400">Призупинити Користувача</DropdownMenu.Item>
                                        <DropdownMenu.Separator />
                                        <DropdownMenu.Item class="text-destructive font-semibold cursor-pointer focus:bg-destructive focus:text-white">Заблокувати Акаунт</DropdownMenu.Item>
                                    </DropdownMenu.Content>
                                </DropdownMenu.Root>
                            </Table.Cell>
                        </Table.Row>
                    {/each}
                </Table.Body>
            </Table.Root>
          </Card.Content>
      </Card.Root>
    </Tabs.Content>
  </Tabs.Root>
</div>

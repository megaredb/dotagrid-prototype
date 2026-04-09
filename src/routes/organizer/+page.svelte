<script lang="ts">
  import * as Tabs from '$lib/components/ui/tabs';
  import * as Card from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Badge } from '$lib/components/ui/badge';
  import { Textarea } from '$lib/components/ui/textarea';
  import * as Table from '$lib/components/ui/table';
  import * as Dialog from '$lib/components/ui/dialog';
  import { Trophy, BarChart3, Plus, AlertCircle, Gavel, Pencil, DollarSign, Calendar, FileText } from '@lucide/svelte';

  interface Tournament {
    id: number;
    name: string;
    teams: number;
    status: string;
    prize: string;
    startDate: string;
    rules: string;
  }

  const activeTournaments: Tournament[] = [
    { id: 1, name: 'Autumn Dota Cup', teams: 16, status: 'Наживо (Раунд 1)', prize: '10000', startDate: '2026-10-15', rules: 'Діють стандартні правила Регіональної Ліги. Сервер: США Схід. Автоматичне створення лобі через ШІ DotaGrid. Усі результати отримуються безпосередньо зі Steam API.' }
  ];

  const matchesForModeration = [
      { id: 101, tourney: 'Autumn Dota Cup', round: 'Чвертьфінали', teams: 'Liquid A. vs Internationals', issue: 'Високий Ризик / Підозрілий GPM', status: 'Очікує Перевірки' },
      { id: 102, tourney: 'Autumn Dota Cup', round: 'Раунд 1', teams: 'VP Juniors vs Navi.NA', issue: 'Гравець Покинув Матч', status: 'На паузі' }
  ];

  // Edit dialog state
  let editDialogOpen = $state(false);
  let editingTournament = $state<Tournament | null>(null);

  function openEditDialog(t: Tournament) {
    editingTournament = { ...t };
    editDialogOpen = true;
  }
</script>

<svelte:head>
  <title>Панель Організатора | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-7xl space-y-8">
  <div class="flex flex-col md:flex-row items-center justify-between">
    <div>
      <h1 class="text-4xl font-extrabold tracking-tight mb-2">Панель Організатора</h1>
      <p class="text-muted-foreground text-lg">Керуйте турнірами, переглядайте аналітику та модеруйте живі матчі.</p>
    </div>
    <div class="bg-secondary/40 px-4 py-2 rounded-xl border border-primary/30 flex items-center gap-3">
      <span class="text-sm font-bold text-muted-foreground uppercase">Бонус Лояльності:</span>
      <span class="font-black text-xl text-primary">2.0%</span>
    </div>
  </div>

  <Tabs.Root value="overview" class="w-full">
    <Tabs.List class="grid grid-cols-3 w-full md:w-[600px] mb-8 bg-card border border-border/50 h-12 rounded-lg p-1">
      <Tabs.Trigger value="overview" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-10 rounded font-bold transition-all"><BarChart3 class="w-4 h-4 mr-2"/>Огляд</Tabs.Trigger>
      <Tabs.Trigger value="create" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-10 rounded font-bold transition-all"><Plus class="w-4 h-4 mr-2"/>Створити</Tabs.Trigger>
      <Tabs.Trigger value="moderation" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-10 rounded font-bold transition-all"><Gavel class="w-4 h-4 mr-2"/>Модерація</Tabs.Trigger>
    </Tabs.List>

    <!-- Overview Tab -->
    <Tabs.Content value="overview" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card.Root class="bg-card border-border/40 shadow-sm border-t-accent border-t-2">
            <Card.Header class="pb-2"><Card.Title class="text-sm font-medium text-muted-foreground uppercase">Всього Турнірів</Card.Title></Card.Header>
            <Card.Content><div class="text-4xl font-black text-foreground">12</div></Card.Content>
        </Card.Root>
        <Card.Root class="bg-card border-border/40 shadow-sm border-t-accent border-t-2">
            <Card.Header class="pb-2"><Card.Title class="text-sm font-medium text-muted-foreground uppercase">Загальний Призовий Фонд</Card.Title></Card.Header>
            <Card.Content><div class="text-4xl font-black text-foreground">$14,500</div></Card.Content>
        </Card.Root>
        <Card.Root class="bg-card border-border/40 shadow-sm border-t-primary border-t-2">
            <Card.Header class="pb-2"><Card.Title class="text-sm font-medium text-muted-foreground uppercase">Частка Доходу (Лояльність)</Card.Title></Card.Header>
            <Card.Content><div class="text-4xl font-black text-primary">$450</div></Card.Content>
        </Card.Root>
      </div>
      
      <Card.Root class="bg-card border-border/40 shadow-sm">
        <Card.Header>
          <div class="flex items-center justify-between">
            <Card.Title>Активні Турніри</Card.Title>
            <Badge variant="outline" class="text-green-400 border-green-500/50 bg-green-500/10">{activeTournaments.length} Наживо</Badge>
          </div>
        </Card.Header>
        <Card.Content class="space-y-3">
          {#each activeTournaments as t (t.id)}
            <div class="flex items-center justify-between p-4 bg-secondary/20 rounded-lg border border-border/50">
              <div class="flex items-center gap-4">
                <div class="p-3 bg-red-500/20 rounded-lg"><Trophy class="w-6 h-6 text-red-500" /></div>
                <div>
                  <p class="font-bold text-lg">{t.name}</p>
                  <p class="text-sm text-muted-foreground flex gap-3"><span>{t.teams} Команд</span> <span>{t.status}</span></p>
                </div>
              </div>
              <div class="flex gap-2">
                <Button variant="outline" size="sm" onclick={() => openEditDialog(t)}>
                  <Pencil class="w-3.5 h-3.5 mr-1.5" /> Редагувати
                </Button>
                <Button variant="ghost" size="sm">Переглянути</Button>
              </div>
            </div>
          {/each}
        </Card.Content>
      </Card.Root>
    </Tabs.Content>

    <!-- Create Tournament Tab -->
    <Tabs.Content value="create" class="space-y-6">
      <Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
          <Card.Header>
              <Card.Title class="text-2xl">Створити Новий Турнір</Card.Title>
              <Card.Description>Запустіть нову подію в екосистемі DotaGrid. Потрібен мінімальний депозит $50 для забезпечення призового фонду (BR04).</Card.Description>
          </Card.Header>
          <Card.Content>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
                <div class="space-y-4">
                    <div class="space-y-2">
                        <Label for="t_name">Назва Турніру</Label>
                        <Input id="t_name" placeholder="напр. Winter Clash 2026" class="bg-background/50 border-border/50" />
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="space-y-2">
                            <Label>Формат</Label>
                            <select class="w-full h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md text-sm cursor-pointer outline-none focus:ring-2 focus:ring-primary">
                                <option value="5v5">5v5 Captains Mode</option>
                                <option value="1v1">1v1 Solo Mid</option>
                            </select>
                        </div>
                        <div class="space-y-2">
                            <Label>Тип Сітки</Label>
                            <select class="w-full h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md text-sm cursor-pointer outline-none focus:ring-2 focus:ring-primary">
                                <option value="single">Single Elimination</option>
                                <option value="double">Double Elimination</option>
                                <option value="robin">Round Robin</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="space-y-2">
                            <Label for="entry">Вступний Внесок (USD)</Label>
                            <Input id="entry" type="number" placeholder="$20" class="bg-background/50 border-border/50" />
                        </div>
                        <div class="space-y-2">
                            <Label>Регіон Сервера</Label>
                            <select class="w-full h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md text-sm cursor-pointer outline-none focus:ring-2 focus:ring-primary">
                                <option value="eu">Європа Захід</option>
                                <option value="use">США Схід</option>
                                <option value="sea">ПСА</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="space-y-4">
                    <div class="space-y-2">
                        <Label for="rules">Правила та регламент</Label>
                        <Textarea id="rules" placeholder="Введіть конкретні правила, заборони або інформацію про розклад..." class="bg-background/50 border-border/50 h-32" />
                    </div>
                    <div class="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                        <h4 class="font-bold text-primary flex items-center gap-2 mb-2"><AlertCircle class="w-4 h-4"/>Автоматична Перевірка</h4>
                        <p class="text-sm text-muted-foreground">Команди перевірятимуться на наявність смурфів за допомогою ШІ. Призовий фонд автоматично розрахується з урахуванням відсотка вашого рівня лояльності.</p>
                    </div>
                    <Button size="lg" class="w-full bg-primary font-bold shadow-lg shadow-primary/20">Оплатити Депозит та Опублікувати</Button>
                </div>
            </div>
          </Card.Content>
      </Card.Root>
    </Tabs.Content>

    <!-- Moderation View Tab -->
    <Tabs.Content value="moderation" class="space-y-6">
      <Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)] border-t-destructive border-t-2">
          <Card.Header>
              <Card.Title class="text-xl flex items-center gap-2 text-destructive"><AlertCircle class="w-5 h-5"/> Потрібна Дія</Card.Title>
              <Card.Description>Матчі, позначені ШІ-визначенням шахрайства, або з надмірними паузами.</Card.Description>
          </Card.Header>
          <Card.Content>
            <Table.Root>
                <Table.Header>
                    <Table.Row class="border-border/30">
                        <Table.Head>Турнір</Table.Head>
                        <Table.Head>Матч</Table.Head>
                        <Table.Head>Проблема</Table.Head>
                        <Table.Head>Статус</Table.Head>
                        <Table.Head class="text-right">Дія</Table.Head>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {#each matchesForModeration as m (m.id)}
                        <Table.Row class="border-border/30 bg-destructive/5 hover:bg-destructive/10">
                            <Table.Cell class="font-medium text-sm">{m.tourney}</Table.Cell>
                            <Table.Cell class="font-bold">{m.teams}</Table.Cell>
                            <Table.Cell class="text-destructive font-mono text-sm">{m.issue}</Table.Cell>
                            <Table.Cell><Badge variant="outline" class="border-destructive text-destructive">{m.status}</Badge></Table.Cell>
                            <Table.Cell class="text-right">
                                <Dialog.Root>
                                    <Dialog.Trigger class="inline-flex items-center justify-center rounded-md text-xs font-semibold h-8 px-3 bg-background border border-destructive text-destructive hover:bg-destructive hover:text-white transition-colors">
                                        Вирішити Спір
                                    </Dialog.Trigger>
                                    <Dialog.Content class="sm:max-w-[425px] bg-popover border-destructive/50 z-50">
                                        <Dialog.Header>
                                            <Dialog.Title>Вирішити Спір</Dialog.Title>
                                            <Dialog.Description>Перегляньте логи та призначте результат матчу вручну.</Dialog.Description>
                                        </Dialog.Header>
                                        <div class="grid gap-4 py-4">
                                            <div class="p-3 bg-secondary/50 rounded-lg text-xs font-mono text-muted-foreground border border-border/50 h-24 overflow-y-auto">
                                                [00:15:32] AI DETECTED ANOMALY<br>
                                                [00:15:32] Liquid A. GPM &gt; 900 (High Risk)<br>
                                                [00:15:33] Match paused.<br>
                                                [00:15:35] Awaiting Mod approval.
                                            </div>
                                            <select class="w-full h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md text-sm cursor-pointer outline-none focus:ring-2 focus:ring-destructive">
                                                <option value="resume">Скасувати Позначку (Відновити Матч)</option>
                                                <option value="t1_win">Примусова Перемога: Liquid A.</option>
                                                <option value="t2_win">Примусова Перемога: Internationals</option>
                                                <option value="cancel">Скасувати Матч та Повернути Кошти</option>
                                            </select>
                                        </div>
                                        <Dialog.Footer>
                                            <Button type="submit" variant="destructive" class="w-full font-bold">Застосувати Ручне Рішення</Button>
                                        </Dialog.Footer>
                                    </Dialog.Content>
                                </Dialog.Root>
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

<!-- Edit Tournament Dialog -->
<Dialog.Root bind:open={editDialogOpen}>
  <Dialog.Content class="sm:max-w-[560px] bg-popover border-border/50 z-50">
    <Dialog.Header>
      <Dialog.Title class="text-xl font-extrabold flex items-center gap-2">
        <Pencil class="w-5 h-5 text-primary" /> Редагувати Турнір
      </Dialog.Title>
      <Dialog.Description>
        Оновіть правила, призовий фонд або розклад для <strong>{editingTournament?.name}</strong>.
      </Dialog.Description>
    </Dialog.Header>

    {#if editingTournament}
      <div class="grid gap-5 py-4">
        <!-- Name -->
        <div class="space-y-2">
          <Label for="edit_name" class="flex items-center gap-2 text-sm font-semibold">
            <FileText class="w-4 h-4 text-muted-foreground" /> Назва Турніру
          </Label>
          <Input id="edit_name" bind:value={editingTournament.name} class="bg-background/60 border-border/50" />
        </div>

        <!-- Prize Pool -->
        <div class="space-y-2">
          <Label for="edit_prize" class="flex items-center gap-2 text-sm font-semibold">
            <DollarSign class="w-4 h-4 text-muted-foreground" /> Призовий Фонд (USD)
          </Label>
          <div class="relative">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">$</span>
            <Input id="edit_prize" type="number" bind:value={editingTournament.prize} class="bg-background/60 border-border/50 pl-7" />
          </div>
        </div>

        <!-- Schedule -->
        <div class="space-y-2">
          <Label for="edit_date" class="flex items-center gap-2 text-sm font-semibold">
            <Calendar class="w-4 h-4 text-muted-foreground" /> Дата Початку
          </Label>
          <Input id="edit_date" type="date" bind:value={editingTournament.startDate} class="bg-background/60 border-border/50" />
        </div>

        <!-- Rules -->
        <div class="space-y-2">
          <Label for="edit_rules" class="flex items-center gap-2 text-sm font-semibold">
            <FileText class="w-4 h-4 text-muted-foreground" /> Правила та регламент
          </Label>
          <Textarea id="edit_rules" bind:value={editingTournament.rules} class="bg-background/60 border-border/50 h-28 resize-none" />
        </div>

        <div class="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <p class="text-xs text-amber-400 font-semibold">⚠ Зміни набувають чинності негайно. Зареєстровані учасники отримають повідомлення про оновлення розкладу.</p>
        </div>
      </div>
    {/if}

    <Dialog.Footer class="flex gap-3">
      <Button variant="outline" class="flex-1" onclick={() => editDialogOpen = false}>Скасувати</Button>
      <Button class="flex-1 bg-primary font-bold shadow-lg shadow-primary/20" onclick={() => editDialogOpen = false}>
        Зберегти Зміни
      </Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>

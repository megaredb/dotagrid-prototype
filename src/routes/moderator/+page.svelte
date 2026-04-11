<script lang="ts">
	import * as Tabs from '$lib/components/ui/tabs';
	import * as Card from '$lib/components/ui/card';
	import * as Avatar from '$lib/components/ui/avatar';
	import * as Table from '$lib/components/ui/table';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { ShieldAlert, AlertTriangle, Eye, CheckCircle2, XCircle, Search, Clock, ShieldBan } from '@lucide/svelte';

	// Mock Data
	const stats = {
		totalReports: 142,
		pendingMatches: 38,
		bannedToday: 12
	};

	const reports = [
		{ id: 'rep_1', user: 'ToxicBoy99', reason: 'Надмірна Токсичність', status: 'Очікує', date: '10 хв тому' },
		{ id: 'rep_2', user: 'NoobMaster69', reason: 'Фідер', status: 'Вирішено', date: '1 год тому' },
		{ id: 'rep_3', user: 'AimbotZ', reason: 'Підозра на Чіти', status: 'На розгляді', date: '2 год тому' },
		{ id: 'rep_4', user: 'AngrySupport', reason: 'Зловживання зв\'язком', status: 'Очікує', date: '3 год тому' },
		{ id: 'rep_5', user: 'SmurfKilla', reason: 'Смурфінг', status: 'Вирішено', date: 'Вчора' }
	];

	const suspiciousMatches = [
		{ id: 'sm_1', matchId: '#8492011', reason: 'Підозра на злив (Зняття предметів)', aiConfidence: '98%', date: '30 хв тому', status: 'Критично' },
		{ id: 'sm_2', matchId: '#8491882', reason: 'Незвичайна поведінка миші (Можливі скрипти)', aiConfidence: '82%', date: '2 год тому', status: 'Очікує' },
		{ id: 'sm_3', matchId: '#8491024', reason: 'Масовий Фід (0-24-1)', aiConfidence: '95%', date: '4 год тому', status: 'Очікує' },
		{ id: 'sm_4', matchId: '#8489993', reason: 'Раптовий сплеск APM (Смурфінг?)', aiConfidence: '76%', date: 'Вчора', status: 'Низький пріоритет' }
	];


</script>

<svelte:head>
	<title>Панель Модератора | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-7xl space-y-8">
	<div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
		<div>
			<h1 class="text-3xl font-bold tracking-tight text-red-500 flex items-center gap-2">
				<ShieldAlert class="w-8 h-8" />
				Панель Модератора
			</h1>
			<p class="text-muted-foreground">Керуйте скаргами користувачів та розглядайте підозрілі матчі.</p>
		</div>
		<div class="flex items-center gap-3 bg-red-950/30 px-4 py-2 rounded-lg border border-red-500/20 backdrop-blur-sm">
			<Avatar.Root class="h-10 w-10 border border-red-500/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Avatar.Image src="https://api.dicebear.com/7.x/bots/svg?seed=mod" alt="Moderator" />
				<Avatar.Fallback>MOD</Avatar.Fallback>
			</Avatar.Root>
			<div>
				<p class="font-bold text-sm leading-none mb-1 text-red-400">Mod_Admin</p>
				<p class="text-xs text-muted-foreground leading-none">Рівень Доступу: <span class="text-red-500 font-semibold">Max</span></p>
			</div>
		</div>
	</div>

	<Tabs.Root value="overview" class="w-full">
		<Tabs.List class="grid w-full grid-cols-3 lg:w-[450px] mb-2 bg-card border border-border/50 h-10 rounded-md p-1">
			<Tabs.Trigger value="overview" class="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 h-8 rounded shadow-none transition-all">
				<Search class="w-4 h-4 mr-2 hidden sm:inline" /> Огляд
			</Tabs.Trigger>
			<Tabs.Trigger value="reports" class="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 h-8 rounded shadow-none transition-all">
				<ShieldBan class="w-4 h-4 mr-2 hidden sm:inline" /> Скарги
			</Tabs.Trigger>
			<Tabs.Trigger value="matches" class="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 h-8 rounded shadow-none transition-all">
				<AlertTriangle class="w-4 h-4 mr-2 hidden sm:inline" /> Підозрілі Матчі
			</Tabs.Trigger>
		</Tabs.List>

		<!-- Overview Tab -->
		<Tabs.Content value="overview" class="space-y-6">
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)] border-t-red-500 border-t-2">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Відкриті Скарги</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.totalReports}</div>
						<p class="text-xs text-accent mt-2 flex items-center font-medium">+15 за останню годину</p>
					</Card.Content>
				</Card.Root>
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Підозрілі Матчі (ШІ)</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.pendingMatches}</div>
						<p class="text-xs text-red-400 mt-2 font-medium">Потребують ручної перевірки</p>
					</Card.Content>
				</Card.Root>
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)] border-t-red-500 border-t-2">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Заблоковано Сьогодні</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.bannedToday}</div>
						<p class="text-xs text-muted-foreground mt-2 flex items-center font-medium">Дякуємо за вашу роботу!</p>
					</Card.Content>
				</Card.Root>
			</div>

			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Card.Header>
					<div class="flex items-center justify-between">
						<div>
							<Card.Title class="text-xl">Останні Скарги</Card.Title>
						</div>
						<Button variant="outline" size="sm" class="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-400">Перейти до Скарг</Button>
					</div>
				</Card.Header>
				<Card.Content>
					<Table.Root>
						<Table.Header>
							<Table.Row class="hover:bg-transparent border-border/30">
								<Table.Head>Користувач</Table.Head>
								<Table.Head>Причина</Table.Head>
								<Table.Head>Статус</Table.Head>
								<Table.Head class="text-right">Час</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{#each reports.slice(0, 3) as report (report.id)}
								<Table.Row class="border-border/30 hover:bg-secondary/40 transition-colors">
									<Table.Cell class="font-medium text-red-300">{report.user}</Table.Cell>
									<Table.Cell>{report.reason}</Table.Cell>
									<Table.Cell>
										<Badge variant={report.status === 'Очікує' ? 'destructive' : report.status === 'На розгляді' ? 'secondary' : 'outline'}>
											{report.status}
										</Badge>
									</Table.Cell>
									<Table.Cell class="text-right text-muted-foreground text-sm">{report.date}</Table.Cell>
								</Table.Row>
							{/each}
						</Table.Body>
					</Table.Root>
				</Card.Content>
			</Card.Root>
		</Tabs.Content>

		<!-- Reports Tab -->
		<Tabs.Content value="reports" class="space-y-6">
			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Card.Header>
					<div class="flex items-center justify-between">
						<div>
							<Card.Title class="text-xl">Керування Скаргами</Card.Title>
							<Card.Description>Переглядайте та обробляйте скарги користувачів.</Card.Description>
						</div>
					</div>
				</Card.Header>
				<Card.Content>
					<Table.Root>
						<Table.Header>
							<Table.Row class="hover:bg-transparent border-border/30">
								<Table.Head>Користувач</Table.Head>
								<Table.Head>Причина</Table.Head>
								<Table.Head>Час</Table.Head>
								<Table.Head>Статус</Table.Head>
								<Table.Head class="text-right">Дії</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{#each reports as report (report.id)}
								<Table.Row class="border-border/30 hover:bg-secondary/40 transition-colors">
									<Table.Cell class="font-medium text-foreground">{report.user}</Table.Cell>
									<Table.Cell>{report.reason}</Table.Cell>
									<Table.Cell class="text-muted-foreground text-sm">{report.date}</Table.Cell>
									<Table.Cell>
										<Badge variant={report.status === 'Очікує' ? 'destructive' : report.status === 'На розгляді' ? 'secondary' : 'outline'}>
											{report.status}
										</Badge>
									</Table.Cell>
									<Table.Cell class="text-right">
										<div class="flex justify-end gap-2">
											<Button variant="ghost" size="icon" class="text-muted-foreground hover:text-primary"><Eye class="w-4 h-4" /></Button>
											<Button variant="ghost" size="icon" class="text-green-500 hover:text-green-400 hover:bg-green-500/10"><CheckCircle2 class="w-4 h-4" /></Button>
											<Button variant="ghost" size="icon" class="text-red-500 hover:text-red-400 hover:bg-red-500/10"><XCircle class="w-4 h-4" /></Button>
										</div>
									</Table.Cell>
								</Table.Row>
							{/each}
						</Table.Body>
					</Table.Root>
				</Card.Content>
			</Card.Root>
		</Tabs.Content>

		<!-- Suspicious Matches Tab -->
		<Tabs.Content value="matches" class="space-y-6">
			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)] relative overflow-hidden">
				<div class="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-red-900/10 via-background to-background pointer-events-none"></div>
				<Card.Header class="relative z-10">
					<div class="flex items-center justify-between">
						<div>
							<Card.Title class="text-xl flex items-center gap-2"><AlertTriangle class="text-red-500 w-5 h-5"/> Підозрілі Матчі</Card.Title>
							<Card.Description>Матчі, які були відмічені системою ШІ як підозрілі.</Card.Description>
						</div>
					</div>
				</Card.Header>
				<Card.Content class="relative z-10">
					<div class="grid grid-cols-1 gap-4">
						{#each suspiciousMatches as match (match.id)}
							<div class="bg-secondary/20 p-4 rounded-xl border border-red-500/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
								<div class="space-y-1">
									<div class="flex items-center gap-2">
										<span class="font-bold text-lg">{match.matchId}</span>
										<Badge variant="outline" class="border-red-500/50 text-red-400 bg-red-900/20">Впевненість ШІ: {match.aiConfidence}</Badge>
									</div>
									<p class="text-sm text-foreground font-medium">{match.reason}</p>
									<p class="text-xs text-muted-foreground flex items-center gap-1"><Clock class="w-3 h-3" /> Створено: {match.date}</p>
								</div>
								<div class="flex gap-2 w-full md:w-auto">
									<Button variant="outline" class="flex-1 md:flex-none">
										<Eye class="w-4 h-4 mr-2" />
										Перегляд Демо
									</Button>
									<Button class="bg-red-600 hover:bg-red-700 text-white flex-1 md:flex-none">
										Заблокувати Гравця
									</Button>
								</div>
							</div>
						{/each}
					</div>
				</Card.Content>
			</Card.Root>
		</Tabs.Content>
	</Tabs.Root>
</div>

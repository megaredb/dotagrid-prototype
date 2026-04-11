<script lang="ts">
	import * as Tabs from '$lib/components/ui/tabs';
	import * as Card from '$lib/components/ui/card';
	import * as Avatar from '$lib/components/ui/avatar';
	import * as Table from '$lib/components/ui/table';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { History, Wallet, Users, ShieldCheck, Sword, ArrowUpRight, CreditCard } from '@lucide/svelte';

	// Mock Data
	const stats = {
		mmr: 4250,
		winrate: '54.2%',
		kda: '3.4'
	};

	const matchHistory = [
		{ id: 1, result: 'Перемога', kda: '12/2/15', gpm: 650, xpm: 720, hero: 'Anti-Mage', date: '2 години тому' },
		{ id: 2, result: 'Поразка', kda: '4/8/9', gpm: 420, xpm: 450, hero: 'Crystal Maiden', date: '5 годин тому' },
		{ id: 3, result: 'Перемога', kda: '8/1/22', gpm: 510, xpm: 600, hero: 'Earthshaker', date: 'Вчора' },
		{ id: 4, result: 'Перемога', kda: '20/4/8', gpm: 780, xpm: 810, hero: 'Shadow Fiend', date: 'Вчора' },
		{ id: 5, result: 'Поразка', kda: '2/10/5', gpm: 390, xpm: 410, hero: 'Lion', date: '2 дні тому' }
	];

	const walletUSD = 150.00;

	const transactions = [
		{ id: 1, desc: 'Виграш у Турнірі — Осінній Кубок', amount: 50.00, type: 'credit', date: '20 Овт, 2026' },
		{ id: 2, desc: 'Виграшний Прогноз — Liquid vs Secret', amount: 75.00, type: 'credit', date: '15 Жовт, 2026' },
		{ id: 3, desc: 'Вступний Внесок — Щотижнева Битва', amount: -10.00, type: 'debit', date: '10 Жовт, 2026' },
		{ id: 4, desc: 'Поповнення через Stripe', amount: 100.00, type: 'credit', date: '01 Жовт, 2026' },
	];

	const myTeams = [
		{
			id: 'team_1',
			name: 'The Internationals',
			roster: [
				{ id: 1, name: 'Arteezy', role: 'Керрі', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rtc' },
				{ id: 2, name: 'Abed', role: 'Мід', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abd' },
				{ id: 3, name: 'Nightfall', role: 'Офлейн', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nfl' },
				{ id: 4, name: 'Cr1t-', role: 'Сапорт', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=crt' },
				{ id: 5, name: 'MegaRed (Ви)', role: 'Повна Підтримка', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=megared' }
			]
		},
		{
			id: 'team_2',
			name: 'Weekend Warriors',
			roster: [
				{ id: 6, name: 'MegaRed (Ви)', role: 'Мід', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=megared' },
				{ id: 7, name: 'NoobMaster69', role: 'Сапорт', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bot1' },
				{ id: 8, name: 'Вільне Місце', role: 'Керрі', avatar: '' }
			]
		}
	];

	let selectedTeamId = $state(myTeams[0].id);
	let selectedTeam = $derived(myTeams.find(t => t.id === selectedTeamId) || myTeams[0]);
</script>

<svelte:head>
	<title>Панель Гравця | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-7xl space-y-8">
	<div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Панель Гравця</h1>
			<p class="text-muted-foreground">Керуйте статистикою, командою та безпечним внутрішнім гаманцем.</p>
		</div>
		<div class="flex items-center gap-3 bg-secondary/30 px-4 py-2 rounded-lg border border-border/50 backdrop-blur-sm">
			<Avatar.Root class="h-10 w-10 border border-primary/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Avatar.Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=megared" alt="MegaRed" />
				<Avatar.Fallback>MR</Avatar.Fallback>
			</Avatar.Root>
			<div>
				<p class="font-bold text-sm leading-none mb-1">MegaRed</p>
				<p class="text-xs text-muted-foreground leading-none">MMR: <span class="text-primary font-semibold">{stats.mmr}</span></p>
			</div>
		</div>
	</div>

	<Tabs.Root value="overview" class="w-full">
		<Tabs.List class="grid w-full grid-cols-3 lg:w-[450px] mb-2 bg-card border border-border/50 h-10 rounded-md p-1">
			<Tabs.Trigger value="overview" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
				<History class="w-4 h-4 mr-2 hidden sm:inline" /> Огляд
			</Tabs.Trigger>
			<Tabs.Trigger value="wallet" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
				<Wallet class="w-4 h-4 mr-2 hidden sm:inline" /> Гаманець
			</Tabs.Trigger>
			<Tabs.Trigger value="team" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
				<Users class="w-4 h-4 mr-2 hidden sm:inline" /> Моя Команда
			</Tabs.Trigger>
		</Tabs.List>

		<!-- Overview Tab -->
		<Tabs.Content value="overview" class="space-y-6">
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Поточний MMR</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.mmr}</div>
						<p class="text-xs text-accent mt-2 flex items-center font-medium"><ArrowUpRight class="w-3 h-3 mr-1" /> +25 з останнього матчу</p>
					</Card.Content>
				</Card.Root>
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Вінрейт (Загальний)</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.winrate}</div>
						<p class="text-xs text-muted-foreground mt-2">На основі 1,420 матчів</p>
					</Card.Content>
				</Card.Root>
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Середній KDA</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.kda}</div>
						<p class="text-xs text-primary mt-2 flex items-center font-medium"><ArrowUpRight class="w-3 h-3 mr-1" /> Топ 15% гравців</p>
					</Card.Content>
				</Card.Root>
			</div>

			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Card.Header>
					<div class="flex items-center justify-between">
						<div>
							<Card.Title class="text-xl">Історія Матчів</Card.Title>
							<Card.Description>Останні матчі надійно перевірені через Steam API.</Card.Description>
						</div>
						<Button variant="outline" size="sm">Переглянути Всі</Button>
					</div>
				</Card.Header>
				<Card.Content>
					<Table.Root>
						<Table.Header>
							<Table.Row class="hover:bg-transparent border-border/30">
								<Table.Head>Герой</Table.Head>
								<Table.Head>Результат</Table.Head>
								<Table.Head>KDA</Table.Head>
								<Table.Head class="hidden md:table-cell">GPM/XPM</Table.Head>
								<Table.Head class="text-right">Дата</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{#each matchHistory as match (match.id)}
								<Table.Row class="border-border/30 hover:bg-secondary/40 transition-colors">
									<Table.Cell class="font-medium text-primary">
										<div class="flex items-center gap-3">
											<div class="w-8 h-8 rounded bg-background flex items-center justify-center border border-border/50">
												<Sword class="w-4 h-4 text-muted-foreground" />
											</div>
											{match.hero}
										</div>
									</Table.Cell>
									<Table.Cell>
										<Badge variant={match.result === 'Перемога' ? 'secondary' : 'destructive'} class="w-16 justify-center">
											{match.result}
										</Badge>
									</Table.Cell>
									<Table.Cell class="font-medium">{match.kda}</Table.Cell>
									<Table.Cell class="hidden md:table-cell text-muted-foreground">{match.gpm} / {match.xpm}</Table.Cell>
									<Table.Cell class="text-right text-muted-foreground text-sm">{match.date}</Table.Cell>
								</Table.Row>
							{/each}
						</Table.Body>
					</Table.Root>
				</Card.Content>
			</Card.Root>
		</Tabs.Content>

		<!-- Wallet Tab -->
		<Tabs.Content value="wallet" class="space-y-6">
			<!-- Internal Balance (USD) — single wallet, Stripe-powered -->
			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)] overflow-hidden relative">
				<div class="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_right,var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
				<Card.Header class="relative z-10">
					<Card.Title class="text-xl">Внутрішній Баланс (USD)</Card.Title>
					<Card.Description>Працює на базі Stripe. Використовується для вступних внесків, виграшів та прогнозів глядачів.</Card.Description>
				</Card.Header>
				<Card.Content class="relative z-10 flex flex-col gap-6">
					<div class="flex flex-col">
						<span class="text-4xl md:text-5xl font-extrabold tracking-tight">${walletUSD.toFixed(2)}</span>
						<span class="text-sm text-primary font-medium flex items-center mt-2">
							<ShieldCheck class="w-4 h-4 mr-1" />
							Внески за турнір, виплати призових та ставки глядачів
						</span>
					</div>
					<div class="flex gap-3">
						<Button class="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex-1">
							<CreditCard class="w-4 h-4 mr-2" />
							Поповнити
						</Button>
						<Button variant="outline" class="font-semibold flex-1">
							Вивести
						</Button>
						<Button variant="outline" class="font-semibold flex-1 bg-background/50 backdrop-blur" href="/bets">
							<History class="w-4 h-4 mr-2" />
							Мої Ставки
						</Button>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Card.Header>
					<Card.Title class="text-xl">Історія Транзакцій</Card.Title>
				</Card.Header>
				<Card.Content>
					<Table.Root>
						<Table.Header>
							<Table.Row class="hover:bg-transparent border-border/30">
								<Table.Head>Опис</Table.Head>
								<Table.Head>Дата</Table.Head>
								<Table.Head class="text-right">Сума (USD)</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{#each transactions as tx (tx.id)}
								<Table.Row class="border-border/30 hover:bg-secondary/40 transition-colors">
									<Table.Cell class="font-medium">{tx.desc}</Table.Cell>
									<Table.Cell class="text-muted-foreground text-sm">{tx.date}</Table.Cell>
									<Table.Cell class="text-right font-bold {tx.type === 'credit' ? 'text-primary' : 'text-foreground'}">
										{tx.type === 'credit' ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
									</Table.Cell>
								</Table.Row>
							{/each}
						</Table.Body>
					</Table.Root>
				</Card.Content>
			</Card.Root>
		</Tabs.Content>

		<!-- My Team Tab -->
		<Tabs.Content value="team" class="space-y-6">
			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Card.Header>
					<div class="flex items-center justify-between mb-4">
						<div>
							<Card.Title class="text-xl">Мої Команди</Card.Title>
							<Card.Description>Керуйте складами у кількох командах.</Card.Description>
						</div>
						<Button variant="outline" size="sm" href="/teams/create">Створити Нову Команду</Button>
					</div>
					<!-- Team Selector -->
					<div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
						{#each myTeams as team (team.id)}
							<Button
								variant={selectedTeamId === team.id ? 'default' : 'secondary'}
								size="sm"
								onclick={() => selectedTeamId = team.id}
								class="min-w-fit rounded-full px-4"
							>
								{team.name}
							</Button>
						{/each}
					</div>
				</Card.Header>
				<Card.Content>
					<div class="flex items-center justify-between mb-4">
						<h3 class="font-bold text-lg">Склад {selectedTeam.name}</h3>
						<Button variant="ghost" size="sm" class="text-primary">⚙️ Налаштування</Button>
					</div>
					<div class="flex flex-col gap-4">
						{#each selectedTeam.roster as player (player.id)}
							<div class="flex items-center justify-between p-3 rounded-lg border border-border/30 bg-background/50">
								<div class="flex items-center gap-4">
									<Avatar.Root class="h-12 w-12 border border-border/50 bg-secondary/50">
										{#if player.avatar}
											<Avatar.Image src={player.avatar} alt={player.name} />
										{/if}
										<Avatar.Fallback>{player.name ? player.name.charAt(0) : '?'}</Avatar.Fallback>
									</Avatar.Root>
									<div>
										<p class="font-bold text-base leading-none mb-1 {player.name.includes('Вільне Місце') ? 'text-muted-foreground italic' : ''}">{player.name}</p>
										<p class="text-sm text-primary font-medium leading-none">{player.role}</p>
									</div>
								</div>
								{#if !player.name.includes('Вільне Місце')}
									<Button variant="ghost" size="sm">Переглянути Профіль</Button>
								{:else}
									<Button variant="outline" size="sm" class="border-dashed border-primary text-primary hover:bg-primary/10">Запросити Гравця</Button>
								{/if}
							</div>
						{/each}
					</div>
				</Card.Content>
			</Card.Root>
		</Tabs.Content>
	</Tabs.Root>
</div>
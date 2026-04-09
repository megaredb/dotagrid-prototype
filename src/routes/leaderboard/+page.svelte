<script lang="ts">
	import * as Tabs from '$lib/components/ui/tabs';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Table from '$lib/components/ui/table';
	import { Trophy, Medal, Users, TrendingUp, Globe, Search, Star, Crown } from '@lucide/svelte';

	interface Player {
		rank: number;
		name: string;
		avatar: string;
		mmr: number;
		winrate: string;
		matches: number;
		region: string;
		trend: 'up' | 'down' | 'same';
	}

	interface Team {
		rank: number;
		name: string;
		tag: string;
		avgMmr: number;
		winrate: string;
		tournaments: number;
		region: string;
		prize: string;
	}

	const players: Player[] = [
		{ rank: 1, name: 'Miracle-', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=miracle', mmr: 11240, winrate: '68.4%', matches: 3421, region: 'Зах. Європа', trend: 'up' },
		{ rank: 2, name: 'YapzOr', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yapzor', mmr: 10980, winrate: '67.1%', matches: 2987, region: 'Зах. Європа', trend: 'up' },
		{ rank: 3, name: 'Arteezy', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rtc', mmr: 10750, winrate: '65.9%', matches: 4102, region: 'Пн. Америка', trend: 'same' },
		{ rank: 4, name: 'Abed', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abd', mmr: 10520, winrate: '64.7%', matches: 2654, region: 'ПСА', trend: 'up' },
		{ rank: 5, name: 'SumaiL', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sumail', mmr: 10320, winrate: '63.2%', matches: 3850, region: 'Пн. Америка', trend: 'down' },
		{ rank: 6, name: 'MidOne', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=midone', mmr: 10100, winrate: '62.8%', matches: 2210, region: 'ПСА', trend: 'up' },
		{ rank: 7, name: 'w33haa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=w33', mmr: 9850, winrate: '61.5%', matches: 1980, region: 'Сх. Європа', trend: 'same' },
		{ rank: 8, name: 'Nightfall', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nfl', mmr: 9720, winrate: '60.4%', matches: 1745, region: 'Зах. Європа', trend: 'down' },
		{ rank: 9, name: 'Cr1t-', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=crt', mmr: 9500, winrate: '59.9%', matches: 2890, region: 'Зах. Європа', trend: 'up' },
		{ rank: 10, name: 'MegaRed', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=megared', mmr: 4250, winrate: '54.2%', matches: 1420, region: 'Сх. Європа', trend: 'up' },
	];

	const teams: Team[] = [
		{ rank: 1, name: 'Team Liquid', tag: 'TL', avgMmr: 9800, winrate: '72.3%', tournaments: 24, region: 'Європа', prize: '$48,500' },
		{ rank: 2, name: 'OG Esports', tag: 'OG', avgMmr: 9540, winrate: '70.1%', tournaments: 21, region: 'Європа', prize: '$41,200' },
		{ rank: 3, name: 'Team Secret', tag: 'SEC', avgMmr: 9310, winrate: '68.8%', tournaments: 19, region: 'Європа', prize: '$35,000' },
		{ rank: 4, name: 'Virtus.pro', tag: 'VP', avgMmr: 9100, winrate: '66.4%', tournaments: 17, region: 'Сх. Європа', prize: '$28,750' },
		{ rank: 5, name: 'Tundra Esports', tag: 'TUN', avgMmr: 8950, winrate: '65.0%', tournaments: 15, region: 'Європа', prize: '$22,000' },
		{ rank: 6, name: 'Entity Gaming', tag: 'ENT', avgMmr: 8720, winrate: '62.7%', tournaments: 13, region: 'Сх. Європа', prize: '$18,500' },
		{ rank: 7, name: 'The Internationals', tag: 'INT', avgMmr: 5200, winrate: '58.3%', tournaments: 8, region: 'Сх. Європа', prize: '$3,200' },
		{ rank: 8, name: 'Weekend Warriors', tag: 'WW', avgMmr: 4800, winrate: '51.2%', tournaments: 5, region: 'Сх. Європа', prize: '$800' },
	];

	function getRankIcon(rank: number) {
		if (rank === 1) return '🥇';
		if (rank === 2) return '🥈';
		if (rank === 3) return '🥉';
		return rank;
	}

	function getTrendColor(trend: 'up' | 'down' | 'same') {
		if (trend === 'up') return 'text-green-400';
		if (trend === 'down') return 'text-red-400';
		return 'text-muted-foreground';
	}

	function getTrendSymbol(trend: 'up' | 'down' | 'same') {
		if (trend === 'up') return '▲';
		if (trend === 'down') return '▼';
		return '—';
	}
</script>

<svelte:head>
	<title>Глобальний Рейтинг | DotaGrid</title>
	<meta name="description" content="Глобальний Рейтинг DotaGrid — Найкращі гравці та команди Dota 2 за MMR та вінрейтом на платформі." />
</svelte:head>

<div class="w-full relative">
	<!-- Hero Banner -->
	<div class="w-full py-16 md:py-24 relative overflow-hidden">
		<div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/15 via-background to-background"></div>
		<div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
		<div class="container mx-auto px-6 max-w-7xl relative z-10 text-center">
			<div class="flex items-center justify-center gap-3 mb-4">
				<Trophy class="w-8 h-8 text-accent" />
				<Badge variant="outline" class="border-accent/50 text-accent bg-accent/10 px-4 py-1 text-sm font-bold uppercase tracking-wider">
					Глобальний Рейтинг
				</Badge>
				<Trophy class="w-8 h-8 text-accent" />
			</div>
			<h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
				Глобальний <span class="text-primary">Рейтинг</span>
			</h1>
			<p class="text-lg text-muted-foreground max-w-2xl mx-auto">
				Офіційний рейтинг платформи DotaGrid. Найкращі гравці та команди, відсортовані за MMR та вінрейтом у всіх змагальних турнірах.
			</p>
		</div>
	</div>

	<div class="container mx-auto px-6 max-w-7xl pb-16">
		<!-- Top 3 Podium -->
		<div class="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
			<!-- 2nd Place -->
			<div class="flex flex-col items-center pt-8">
				<div class="relative">
					<img src={players[1].avatar} alt={players[1].name} class="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-slate-400 shadow-lg shadow-slate-400/20 bg-secondary" />
					<div class="absolute -bottom-2 -right-2 w-7 h-7 bg-slate-400 rounded-full flex items-center justify-center text-xs font-black text-background">2</div>
				</div>
				<p class="font-bold text-sm mt-4 text-center truncate max-w-full">{players[1].name}</p>
				<p class="text-xs text-muted-foreground">{players[1].mmr.toLocaleString()} MMR</p>
				<div class="mt-2 w-full bg-slate-400/30 rounded-t-lg h-16 flex items-end justify-center pb-2">
					<Medal class="w-5 h-5 text-slate-400" />
				</div>
			</div>

			<!-- 1st Place -->
			<div class="flex flex-col items-center">
				<Crown class="w-6 h-6 text-accent mb-1 drop-shadow-[0_0_8px_rgba(var(--color-accent),0.8)]" />
				<div class="relative">
					<img src={players[0].avatar} alt={players[0].name} class="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-accent shadow-lg shadow-accent/30 bg-secondary" />
					<div class="absolute -bottom-2 -right-2 w-7 h-7 bg-accent rounded-full flex items-center justify-center text-xs font-black text-background">1</div>
				</div>
				<p class="font-bold text-sm mt-4 text-center truncate max-w-full">{players[0].name}</p>
				<p class="text-xs text-muted-foreground">{players[0].mmr.toLocaleString()} MMR</p>
				<div class="mt-2 w-full bg-accent/20 rounded-t-lg h-24 flex items-end justify-center pb-2">
					<Star class="w-5 h-5 text-accent" />
				</div>
			</div>

			<!-- 3rd Place -->
			<div class="flex flex-col items-center pt-12">
				<div class="relative">
					<img src={players[2].avatar} alt={players[2].name} class="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-amber-700 shadow-lg shadow-amber-700/20 bg-secondary" />
					<div class="absolute -bottom-2 -right-2 w-7 h-7 bg-amber-700 rounded-full flex items-center justify-center text-xs font-black text-background">3</div>
				</div>
				<p class="font-bold text-sm mt-4 text-center truncate max-w-full">{players[2].name}</p>
				<p class="text-xs text-muted-foreground">{players[2].mmr.toLocaleString()} MMR</p>
				<div class="mt-2 w-full bg-amber-700/20 rounded-t-lg h-10 flex items-end justify-center pb-2">
					<Medal class="w-5 h-5 text-amber-700" />
				</div>
			</div>
		</div>

		<!-- Tabs -->
		<Tabs.Root value="players" class="w-full">
			<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
				<Tabs.List class="grid grid-cols-2 w-full sm:w-64 bg-card border border-border/50 h-10 rounded-md p-1">
					<Tabs.Trigger value="players" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
						<Users class="w-4 h-4 mr-2" /> Гравці
					</Tabs.Trigger>
					<Tabs.Trigger value="teams" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
						<Trophy class="w-4 h-4 mr-2" /> Команди
					</Tabs.Trigger>
				</Tabs.List>
				<div class="flex items-center gap-3 w-full sm:w-auto">
					<div class="relative flex-1 sm:w-64">
						<Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
						<input type="text" placeholder="Пошук гравця..." class="w-full h-10 pl-9 pr-4 rounded-md bg-card border border-border/50 text-sm outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground" />
					</div>
					<Button variant="outline" size="sm" class="gap-2 shrink-0">
						<Globe class="w-4 h-4" /> Усі Регіони
					</Button>
				</div>
			</div>

			<!-- Players Tab -->
			<Tabs.Content value="players">
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Content class="p-0">
						<Table.Root>
							<Table.Header>
								<Table.Row class="hover:bg-transparent border-border/30">
									<Table.Head class="w-16 text-center">#</Table.Head>
									<Table.Head>Гравець</Table.Head>
									<Table.Head class="text-right">MMR</Table.Head>
									<Table.Head class="text-right hidden sm:table-cell">Вінрейт</Table.Head>
									<Table.Head class="text-right hidden md:table-cell">Матчі</Table.Head>
									<Table.Head class="text-right hidden lg:table-cell">Регіон</Table.Head>
									<Table.Head class="text-right hidden sm:table-cell">Тенденція</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{#each players as player (player.rank)}
									<Table.Row class="border-border/30 hover:bg-secondary/40 transition-colors {player.rank <= 3 ? 'bg-accent/5' : ''}">
										<Table.Cell class="text-center font-black text-lg">
											{#if player.rank <= 3}
												<span>{getRankIcon(player.rank)}</span>
											{:else}
												<span class="text-muted-foreground text-sm">{player.rank}</span>
											{/if}
										</Table.Cell>
										<Table.Cell>
											<div class="flex items-center gap-3">
												<img src={player.avatar} alt={player.name} class="w-9 h-9 rounded-full bg-secondary border border-border/50" />
												<span class="font-bold">{player.name}</span>
												{#if player.name === 'MegaRed'}
													<Badge class="bg-primary/20 text-primary text-[10px] py-0 px-1.5 border-none pointer-events-none">Ви</Badge>
												{/if}
											</div>
										</Table.Cell>
										<Table.Cell class="text-right font-mono font-bold text-primary">{player.mmr.toLocaleString()}</Table.Cell>
										<Table.Cell class="text-right hidden sm:table-cell font-semibold">{player.winrate}</Table.Cell>
										<Table.Cell class="text-right hidden md:table-cell text-muted-foreground">{player.matches.toLocaleString()}</Table.Cell>
										<Table.Cell class="text-right hidden lg:table-cell">
											<Badge variant="outline" class="text-xs font-medium">{player.region}</Badge>
										</Table.Cell>
										<Table.Cell class="text-right hidden sm:table-cell font-bold {getTrendColor(player.trend)}">{getTrendSymbol(player.trend)}</Table.Cell>
									</Table.Row>
								{/each}
							</Table.Body>
						</Table.Root>
					</Card.Content>
				</Card.Root>
			</Tabs.Content>

			<!-- Teams Tab -->
			<Tabs.Content value="teams">
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Content class="p-0">
						<Table.Root>
							<Table.Header>
								<Table.Row class="hover:bg-transparent border-border/30">
									<Table.Head class="w-16 text-center">#</Table.Head>
									<Table.Head>Команда</Table.Head>
									<Table.Head class="text-right hidden sm:table-cell">Сер. MMR</Table.Head>
									<Table.Head class="text-right">Вінрейт</Table.Head>
									<Table.Head class="text-right hidden md:table-cell">Турніри</Table.Head>
									<Table.Head class="text-right hidden lg:table-cell">Регіон</Table.Head>
									<Table.Head class="text-right hidden md:table-cell">Виграно Призових</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{#each teams as team (team.rank)}
									<Table.Row class="border-border/30 hover:bg-secondary/40 transition-colors {team.rank <= 3 ? 'bg-accent/5' : ''}">
										<Table.Cell class="text-center font-black text-lg">
											{#if team.rank <= 3}
												<span>{getRankIcon(team.rank)}</span>
											{:else}
												<span class="text-muted-foreground text-sm">{team.rank}</span>
											{/if}
										</Table.Cell>
										<Table.Cell>
											<div class="flex items-center gap-3">
												<div class="w-9 h-9 rounded bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-black text-primary">{team.tag}</div>
												<span class="font-bold">{team.name}</span>
											</div>
										</Table.Cell>
										<Table.Cell class="text-right hidden sm:table-cell font-mono font-bold text-primary">{team.avgMmr.toLocaleString()}</Table.Cell>
										<Table.Cell class="text-right font-semibold">{team.winrate}</Table.Cell>
										<Table.Cell class="text-right hidden md:table-cell text-muted-foreground">{team.tournaments}</Table.Cell>
										<Table.Cell class="text-right hidden lg:table-cell">
											<Badge variant="outline" class="text-xs font-medium">{team.region}</Badge>
										</Table.Cell>
										<Table.Cell class="text-right hidden md:table-cell font-semibold text-accent">{team.prize}</Table.Cell>
									</Table.Row>
								{/each}
							</Table.Body>
						</Table.Root>
					</Card.Content>
				</Card.Root>
			</Tabs.Content>
		</Tabs.Root>

		<p class="text-center text-xs text-muted-foreground mt-8 flex items-center justify-center gap-2">
			<TrendingUp class="w-3 h-3" />
			Рейтинг оновлюється кожні 24 години на основі підтверджених результатів турнірів.
		</p>
	</div>
</div>

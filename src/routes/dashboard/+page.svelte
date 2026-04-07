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
		{ id: 1, result: 'Win', kda: '12/2/15', gpm: 650, xpm: 720, hero: 'Anti-Mage', date: '2 hours ago' },
		{ id: 2, result: 'Loss', kda: '4/8/9', gpm: 420, xpm: 450, hero: 'Crystal Maiden', date: '5 hours ago' },
		{ id: 3, result: 'Win', kda: '8/1/22', gpm: 510, xpm: 600, hero: 'Earthshaker', date: 'Yesterday' },
		{ id: 4, result: 'Win', kda: '20/4/8', gpm: 780, xpm: 810, hero: 'Shadow Fiend', date: 'Yesterday' },
		{ id: 5, result: 'Loss', kda: '2/10/5', gpm: 390, xpm: 410, hero: 'Lion', date: '2 days ago' }
	];

	const walletUSD = 150.00;

	const transactions = [
		{ id: 1, desc: 'Tournament Winnings — Autumn Cup', amount: 50.00, type: 'credit', date: 'Oct 20, 2026' },
		{ id: 2, desc: 'Winning Prediction — Liquid vs Secret', amount: 75.00, type: 'credit', date: 'Oct 15, 2026' },
		{ id: 3, desc: 'Entry Fee — Weekly Rumble', amount: -10.00, type: 'debit', date: 'Oct 10, 2026' },
		{ id: 4, desc: 'Deposit via Stripe', amount: 100.00, type: 'credit', date: 'Oct 01, 2026' },
	];

	const myTeams = [
		{
			id: 'team_1',
			name: 'The Internationals',
			roster: [
				{ id: 1, name: 'Arteezy', role: 'Carry', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rtc' },
				{ id: 2, name: 'Abed', role: 'Mid', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abd' },
				{ id: 3, name: 'Nightfall', role: 'Offlane', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nfl' },
				{ id: 4, name: 'Cr1t-', role: 'Support', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=crt' },
				{ id: 5, name: 'MegaRed (You)', role: 'Hard Support', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=megared' }
			]
		},
		{
			id: 'team_2',
			name: 'Weekend Warriors',
			roster: [
				{ id: 6, name: 'MegaRed (You)', role: 'Mid', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=megared' },
				{ id: 7, name: 'NoobMaster69', role: 'Support', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bot1' },
				{ id: 8, name: 'Open Slot', role: 'Carry', avatar: '' }
			]
		}
	];

	let selectedTeamId = $state(myTeams[0].id);
	let selectedTeam = $derived(myTeams.find(t => t.id === selectedTeamId) || myTeams[0]);
</script>

<svelte:head>
	<title>Player Dashboard | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-7xl space-y-8">
	<div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Player Dashboard</h1>
			<p class="text-muted-foreground">Manage your stats, team, and secure internal wallet.</p>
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
				<History class="w-4 h-4 mr-2 hidden sm:inline" /> Overview
			</Tabs.Trigger>
			<Tabs.Trigger value="wallet" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
				<Wallet class="w-4 h-4 mr-2 hidden sm:inline" /> Wallet
			</Tabs.Trigger>
			<Tabs.Trigger value="team" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
				<Users class="w-4 h-4 mr-2 hidden sm:inline" /> My Team
			</Tabs.Trigger>
		</Tabs.List>

		<!-- Overview Tab -->
		<Tabs.Content value="overview" class="space-y-6">
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current MMR</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.mmr}</div>
						<p class="text-xs text-accent mt-2 flex items-center font-medium"><ArrowUpRight class="w-3 h-3 mr-1" /> +25 from last match</p>
					</Card.Content>
				</Card.Root>
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Winrate (Overall)</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.winrate}</div>
						<p class="text-xs text-muted-foreground mt-2">Based on 1,420 matches</p>
					</Card.Content>
				</Card.Root>
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header class="pb-2">
						<Card.Title class="text-sm font-medium text-muted-foreground uppercase tracking-wider">Average KDA</Card.Title>
					</Card.Header>
					<Card.Content>
						<div class="text-4xl font-bold">{stats.kda}</div>
						<p class="text-xs text-primary mt-2 flex items-center font-medium"><ArrowUpRight class="w-3 h-3 mr-1" /> Top 15% of players</p>
					</Card.Content>
				</Card.Root>
			</div>

			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Card.Header>
					<div class="flex items-center justify-between">
						<div>
							<Card.Title class="text-xl">Match History</Card.Title>
							<Card.Description>Recent matches validated securely via Steam API.</Card.Description>
						</div>
						<Button variant="outline" size="sm">View All</Button>
					</div>
				</Card.Header>
				<Card.Content>
					<Table.Root>
						<Table.Header>
							<Table.Row class="hover:bg-transparent border-border/30">
								<Table.Head>Hero</Table.Head>
								<Table.Head>Result</Table.Head>
								<Table.Head>KDA</Table.Head>
								<Table.Head class="hidden md:table-cell">GPM/XPM</Table.Head>
								<Table.Head class="text-right">Date</Table.Head>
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
										<Badge variant={match.result === 'Win' ? 'secondary' : 'destructive'} class="w-16 justify-center">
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
					<Card.Title class="text-xl">Internal Balance (USD)</Card.Title>
					<Card.Description>Powered by Stripe. Used for entry fees, winnings, and spectator predictions.</Card.Description>
				</Card.Header>
				<Card.Content class="relative z-10 flex flex-col gap-6">
					<div class="flex flex-col">
						<span class="text-4xl md:text-5xl font-extrabold tracking-tight">${walletUSD.toFixed(2)}</span>
						<span class="text-sm text-primary font-medium flex items-center mt-2">
							<ShieldCheck class="w-4 h-4 mr-1" />
							Tournament entries, prize payouts & spectator bets
						</span>
					</div>
					<div class="flex gap-3">
						<Button class="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex-1">
							<CreditCard class="w-4 h-4 mr-2" />
							Deposit via Stripe
						</Button>
						<Button variant="outline" class="font-semibold flex-1">
							Withdraw
						</Button>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
				<Card.Header>
					<Card.Title class="text-xl">Transaction History</Card.Title>
				</Card.Header>
				<Card.Content>
					<Table.Root>
						<Table.Header>
							<Table.Row class="hover:bg-transparent border-border/30">
								<Table.Head>Description</Table.Head>
								<Table.Head>Date</Table.Head>
								<Table.Head class="text-right">Amount (USD)</Table.Head>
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
							<Card.Title class="text-xl">My Teams</Card.Title>
							<Card.Description>Manage your rosters across multiple teams.</Card.Description>
						</div>
						<Button variant="outline" size="sm">Create New Team</Button>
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
						<h3 class="font-bold text-lg">{selectedTeam.name} Roster</h3>
						<Button variant="ghost" size="sm" class="text-primary">⚙️ Settings</Button>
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
										<p class="font-bold text-base leading-none mb-1 {player.name.includes('Open Slot') ? 'text-muted-foreground italic' : ''}">{player.name}</p>
										<p class="text-sm text-primary font-medium leading-none">{player.role}</p>
									</div>
								</div>
								{#if !player.name.includes('Open Slot')}
									<Button variant="ghost" size="sm">View Profile</Button>
								{:else}
									<Button variant="outline" size="sm" class="border-dashed border-primary text-primary hover:bg-primary/10">Invite Player</Button>
								{/if}
							</div>
						{/each}
					</div>
				</Card.Content>
			</Card.Root>
		</Tabs.Content>
	</Tabs.Root>
</div>
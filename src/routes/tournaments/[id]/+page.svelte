<script lang="ts">
	import * as Tabs from '$lib/components/ui/tabs';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Avatar from '$lib/components/ui/avatar';
	import * as Dialog from '$lib/components/ui/dialog';
	import * as Tooltip from '$lib/components/ui/tooltip';
	import { Trophy, Users, GitMerge, Radio, Info, Swords, MessageCircle, Globe, MessageSquare, CheckCircle2 } from '@lucide/svelte';
	import BetCard from '$lib/components/BetCard.svelte';

	// Mock Data
	const tournament = {
		name: 'Autumn Dota Cup',
		status: 'Наживо',
		prize: '$10,000 USD',
		buyIn: '$20 / Команда',
		format: '5v5 Captains Mode',
		organizer: 'Офіційний DotaGrid',
		participants: 16
	};

	const liveMatches = [
		{ id: 1, teamA: 'The Internationals', teamB: 'Weekend Warriors', score: '2 - 1', oddsA: '1.4x', oddsB: '2.8x', time: '34:12' },
		{ id: 2, teamA: 'Team Liquid Amateurs', teamB: 'SoloMidOrFeed', score: '0 - 0', oddsA: '1.9x', oddsB: '1.9x', time: '12:05' }
	];

	// Bracket Data (Single Elimination Mock)
	const bracket = [
		{
			id: 'round_1',
			round: 'Чвертьфінали',
			matches: [
				{ id: 'm1', t1: 'Internationals', s1: 2, t2: 'Liquid A.', s2: 1 },
				{ id: 'm2', t1: 'Team Secret', s1: 0, t2: 'OG Fans', s2: 2 },
				{ id: 'm3', t1: 'VP Juniors', s1: 2, t2: 'Navi.NA', s2: 0 },
				{ id: 'm4', t1: 'Tundra Boiz', s1: 1, t2: 'Entity.L', s2: 2 }
			]
		},
		{
			id: 'round_2',
			round: 'Півфінали',
			matches: [
				{ id: 'm5', t1: 'Internationals', s1: '-', t2: 'OG Fans', s2: '-' },
				{ id: 'm6', t1: 'VP Juniors', s1: '-', t2: 'Entity.L', s2: '-' }
			]
		},
		{
			id: 'round_3',
			round: 'Гранд Фінал',
			matches: [
				{ id: 'm7', t1: 'TBD', s1: '-', t2: 'TBD', s2: '-' }
			]
		}
	];

	// Registration State
	let showRegistrationModal = $state(false);
	let registrationStatus = $state<'idle' | 'success'>('idle');
	let mockBalance = 50.00;
	let fee = 20.00;

	const myTeams = [
		{ id: 'team_1', name: 'The Internationals' },
		{ id: 'team_2', name: 'Weekend Warriors' }
	];
	let selectedRegistrationTeamId = $state(myTeams[0].id);
	
	function handleRegister() {
		registrationStatus = 'success';
		setTimeout(() => {
			showRegistrationModal = false;
			registrationStatus = 'idle'; // reset for demo purposes
		}, 3000);
	}
</script>

<div class="w-full relative overflow-hidden bg-background">
	<!-- Hero Header -->
	<div class="w-full h-64 md:h-80 relative flex items-end pb-8">
		<div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"></div>
		<div class="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
		
		<div class="container mx-auto p-6 max-w-7xl relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
			<div>
						<div class="flex flex-col sm:flex-row gap-4 mb-4">
							<Button size="lg" class="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/20" onclick={() => showRegistrationModal = true}>
								Register Now — ${fee}
							</Button>
							<Button size="lg" variant="outline" class="font-semibold bg-background/50 backdrop-blur-sm border-border/50">
								<Users class="w-4 h-4 mr-2" /> Find Team
							</Button>
						</div>
				<h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">{tournament.name}</h1>
				<p class="text-lg text-muted-foreground font-medium">Організатор <span class="text-primary">{tournament.organizer}</span></p>
			</div>
			
			<div class="flex flex-wrap items-center gap-6 bg-card/60 backdrop-blur-md p-4 rounded-xl border border-border/50 shadow-xl">
				<div>
					<p class="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Призовий Фонд</p>
					<p class="text-2xl font-bold text-accent">{tournament.prize}</p>
				</div>
				<div class="h-10 w-px bg-border/50 hidden md:block"></div>
				<div>
					<p class="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Внесок</p>
					<p class="text-2xl font-bold text-white">{tournament.buyIn}</p>
				</div>
				<Tooltip.Root>
					<Tooltip.Trigger class="ml-0 md:ml-4 inline-block cursor-not-allowed">
						<Button size="lg" class="font-bold tracking-wide pointer-events-none shadow-lg opacity-80" disabled>Зареєструвати Команду</Button>
					</Tooltip.Trigger>
					<Tooltip.Content class="bg-popover border-destructive z-50 p-3">
						<p class="font-bold text-destructive mb-1">Реєстрацію Заблоковано (BR04, BR06)</p>
						<ul class="text-sm text-muted-foreground list-disc pl-4 mb-2 space-y-1">
							<li>Склад команди менш ніж 5 гравців.</li>
							<li>Недостатньо коштів на Основному Балансі (Потрібно: $20).</li>
						</ul>
						<p class="text-xs text-muted-foreground opacity-70">Оновіть свій склад та баланс через Панель Керування.</p>
					</Tooltip.Content>
				</Tooltip.Root>
			</div>
		</div>
	</div>

	<div class="container mx-auto p-6 max-w-7xl py-8 flex flex-col lg:flex-row gap-8">
		<div class="flex-1 min-w-0">
		<Tabs.Root value="bracket" class="w-full">
			<Tabs.List class="grid w-full grid-cols-4 lg:w-[600px] mb-8 bg-card border border-border/50 h-10 rounded-md p-1">
				<Tabs.Trigger value="info" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
					<Info class="w-4 h-4 mr-2 hidden sm:inline" /> Інфо
				</Tabs.Trigger>
				<Tabs.Trigger value="teams" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
					<Users class="w-4 h-4 mr-2 hidden sm:inline" /> Команди ({tournament.participants})
				</Tabs.Trigger>
				<Tabs.Trigger value="bracket" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
					<GitMerge class="w-4 h-4 mr-2 hidden sm:inline" /> Сітка
				</Tabs.Trigger>
				<Tabs.Trigger value="live" class="data-[state=active]:bg-primary/20 data-[state=active]:text-primary h-8 rounded shadow-none transition-all">
					<Radio class="w-4 h-4 mr-2 hidden sm:inline" /> Матчі Наживо
				</Tabs.Trigger>
			</Tabs.List>

			<!-- Minimal tabs -->
			<Tabs.Content value="info" class="space-y-6">
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header><Card.Title class="text-2xl">Правила та регламент</Card.Title></Card.Header>
					<Card.Content>
						<div class="prose prose-invert max-w-none text-muted-foreground leading-relaxed space-y-4">
							<p>Діють стандартні правила Регіональної Ліги. Сервер: США Схід. Автоматичне створення лобі через ШІ DotaGrid.</p>
							<h3 class="text-foreground font-bold text-lg mt-6 mb-2">Налаштування Матчу</h3>
							<ul class="list-disc pl-6 space-y-1">
								<li><strong>Режим Гри:</strong> Captains Mode (5v5)</li>
								<li><strong>Пароль Лобі:</strong> Генерується автоматично та надсилається через платформу</li>
								<li><strong>Глядачі:</strong> Дозволено (Застосовано затримку DotaGrid)</li>
							</ul>
							<h3 class="text-foreground font-bold text-lg mt-6 mb-2">Фінансові умови</h3>
							<p>Усі виплати безпечно обробляються через внутрішні баланси, інтегровані зі Stripe. Призовий фонд буде автоматично розділений між переможцями після перевірки смарт-контрактами та перевірки чесності матчів ШІ протягом 24 годин після завершення Гранд Фіналу.</p>
						</div>
					</Card.Content>
				</Card.Root>
			</Tabs.Content>

			<Tabs.Content value="teams" class="space-y-6">
				<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
					<Card.Header><Card.Title>Команди-учасники</Card.Title></Card.Header>
					<Card.Content>
						<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
							{#each [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] as teamNum (teamNum)}
								<div class="p-3 bg-secondary/20 rounded-lg border border-border/30 flex items-center gap-3">
									<div class="w-8 h-8 bg-primary/20 rounded flex items-center justify-center text-primary text-xs font-bold">{teamNum}</div>
									<span class="font-medium text-sm">Команда {teamNum}</span>
								</div>
							{/each}
						</div>
					</Card.Content>
				</Card.Root>
			</Tabs.Content>

			<!-- Bracket Tab -->
			<Tabs.Content value="bracket" class="space-y-6">
				<div class="overflow-x-auto pb-4">
				<Card.Root class="bg-card border-border/40 min-w-max shadow-[0_1px_2px_rgba(0,0,0,0.1)] border-t-accent border-t-2">
					<Card.Header class="pb-2">
						<Card.Title class="text-xl flex items-center gap-2 mb-4"><Trophy class="w-5 h-5 text-accent"/> Офіційна Сітка</Card.Title>
					</Card.Header>
					<Card.Content class="p-8">
						<div class="flex gap-16 md:gap-24 relative">
							{#each bracket as round (round.id)}
								<div class="flex flex-col justify-around gap-8 relative w-[220px] shrink-0">
									<h4 class="text-center font-bold text-muted-foreground uppercase tracking-widest text-xs mb-8 absolute -top-8 w-full">{round.round}</h4>
									{#each round.matches as match (match.id)}
										<div class="relative bg-secondary/30 rounded-lg border border-border/50 shadow-md overflow-hidden flex flex-col items-stretch">
											<div class="flex justify-between items-center px-4 py-2.5 border-b border-border/50 bg-background/50 {match.s1 > match.s2 ? 'border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}">
												<span class="font-bold text-sm {match.s1 > match.s2 ? 'text-foreground' : 'text-muted-foreground'}">{match.t1}</span>
												<span class="font-mono font-bold {match.s1 > match.s2 ? 'text-primary' : 'text-muted-foreground'}">{match.s1}</span>
											</div>
											<div class="flex justify-between items-center px-4 py-2.5 bg-background/50 {match.s2 > match.s1 ? 'border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}">
												<span class="font-bold text-sm {match.s2 > match.s1 ? 'text-foreground' : 'text-muted-foreground'}">{match.t2}</span>
												<span class="font-mono font-bold {match.s2 > match.s1 ? 'text-primary' : 'text-muted-foreground'}">{match.s2}</span>
											</div>
										</div>
									{/each}
								</div>
							{/each}
						</div>
					</Card.Content>
				</Card.Root>
				</div>
			</Tabs.Content>

			<!-- Live Matches (Betting) Tab -->
			<Tabs.Content value="live" class="space-y-6">
				<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
					{#each liveMatches as live (live.id)}
						<Card.Root class="bg-card border-primary/30 shadow-[0_0_20px_rgba(var(--color-primary),0.05)] relative overflow-hidden group">
							<div class="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none"></div>
							<div class="absolute top-0 right-0 p-4 z-10">
								<Badge variant="destructive" class="animate-pulse shadow-[0_0_10px_rgba(255,0,0,0.5)] bg-red-600">Гра 1 • {live.time}</Badge>
							</div>
							<Card.Header class="relative z-10">
								<Card.Title class="text-xl flex items-center gap-2"><Swords class="w-5 h-5 text-primary"/> Матч Наживо</Card.Title>
								<Card.Description>Прогнози для глядачів відкриті. Баланс безпечно обробляється.</Card.Description>
							</Card.Header>
							<Card.Content class="relative z-10">
								<div class="flex items-center justify-between my-8 px-2">
									<div class="text-center w-5/12 min-w-0">
										<p class="font-extrabold text-sm md:text-lg mb-2 truncate px-1">{live.teamA}</p>
										<Badge variant="outline" class="text-accent border-accent/50 bg-accent/10 px-3 py-1">{live.oddsA}</Badge>
									</div>
									<div class="text-center shrink-0 px-2">
										<p class="text-2xl md:text-4xl font-black text-primary tracking-widest leading-none drop-shadow-md">{live.score}</p>
										<p class="text-xs text-muted-foreground uppercase mt-4 font-bold tracking-widest">BO3</p>
									</div>
									<div class="text-center w-5/12 min-w-0">
										<p class="font-extrabold text-sm md:text-lg mb-2 truncate px-1">{live.teamB}</p>
										<Badge variant="outline" class="text-accent border-accent/50 bg-accent/10 px-3 py-1">{live.oddsB}</Badge>
									</div>
								</div>

								<div class="max-w-md mx-auto mt-4">
									<BetCard 
										teamA={live.teamA} 
										teamB={live.teamB} 
										oddsA={live.oddsA} 
										oddsB={live.oddsB} 
										status="open" 
									/>
								</div>
							</Card.Content>
						</Card.Root>
					{/each}
				</div>
			</Tabs.Content>
		</Tabs.Root>
		</div>

		<!-- Organizer Sidebar -->
		<div class="w-full lg:w-80 shrink-0 space-y-6">
			<Card.Root class="bg-card border-border/40 shadow-[0_1px_2px_rgba(0,0,0,0.1)] relative overflow-hidden">
				<div class="absolute inset-x-0 h-24 bg-gradient-to-r from-primary/20 via-background to-accent/20"></div>
				<Card.Header class="relative pt-16 flex flex-col items-center text-center">
					<Avatar.Root class="w-20 h-20 border-4 border-card bg-background shadow-xl mb-2">
						<Avatar.Image src="https://api.dicebear.com/7.x/identicon/svg?seed=DotaGrid" alt="Organizer" />
						<Avatar.Fallback>ORG</Avatar.Fallback>
					</Avatar.Root>
					<Card.Title class="text-xl">{tournament.organizer}</Card.Title>
					<Badge variant="outline" class="mt-2 text-primary border-primary/50 bg-primary/10">Офіційний Організатор</Badge>
				</Card.Header>
				<Card.Content class="space-y-4">
					<p class="text-sm text-muted-foreground text-center">Проведення турнірів преміум-рівня для глобальної змагальної спільноти.</p>
					
					<div class="pt-4 border-t border-border/30 flex justify-center gap-4">
						<Button variant="ghost" size="icon" class="rounded-full hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/10" title="Website">
							<Globe class="w-5 h-5" />
						</Button>
						<Button variant="ghost" size="icon" class="rounded-full hover:text-[#5865F2] hover:bg-[#5865F2]/10" title="Discord">
							<MessageSquare class="w-5 h-5" />
						</Button>
						<Button variant="ghost" size="icon" class="rounded-full hover:text-foreground hover:bg-secondary/40" title="Threads">
							<MessageCircle class="w-5 h-5" />
						</Button>
					</div>
				</Card.Content>
			</Card.Root>
		</div>
	</div>
</div>

<!-- Registration Dialog -->
<Dialog.Root bind:open={showRegistrationModal}>
	<Dialog.Content class="sm:max-w-md bg-card border-border/50 z-50">
		{#if registrationStatus === 'success'}
			<div class="flex flex-col items-center justify-center py-10 space-y-4">
				<div class="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
					<CheckCircle2 class="w-8 h-8 text-green-400" />
				</div>
				<Dialog.Title class="text-2xl font-bold text-center">Registration Confirmed!</Dialog.Title>
				<Dialog.Description class="text-center">
					Your team is registered for the Autumn Dota Cup. We'll send a notification when the bracket is finalized.
				</Dialog.Description>
			</div>
		{:else}
			<Dialog.Header>
				<Dialog.Title class="text-xl font-bold">Register for Tournament</Dialog.Title>
				<Dialog.Description>
					Confirm your team's entry into {tournament.name}. A ${fee} registration fee will be deducted from your internal balance.
				</Dialog.Description>
			</Dialog.Header>

			<div class="space-y-6 py-4">
				<div class="bg-secondary/30 p-4 rounded-lg border border-border/40 space-y-3">
					<h4 class="font-semibold text-sm text-muted-foreground uppercase tracking-widest">Requirements Check</h4>
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-2">
							<CheckCircle2 class="w-5 h-5 text-green-400" />
							<span class="font-medium text-sm">Команда</span>
						</div>
						<select 
							class="bg-background border border-border/50 text-sm rounded-md px-3 py-1 text-primary outline-none focus:border-primary/50"
							bind:value={selectedRegistrationTeamId}
						>
							{#each myTeams as team (team.id)}
								<option value={team.id}>{team.name}</option>
							{/each}
						</select>
					</div>
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-2">
							<CheckCircle2 class="w-5 h-5 text-green-400" />
							<span class="font-medium text-sm">Sufficient Funds</span>
						</div>
						<span class="text-sm text-green-400 font-mono">${mockBalance.toFixed(2)} available</span>
					</div>
				</div>

				<div class="space-y-4">
					<div class="flex items-center justify-between font-bold text-lg">
						<span>Total Entry Fee</span>
						<span class="text-primary">${fee.toFixed(2)}</span>
					</div>
				</div>
			</div>

			<Dialog.Footer class="sm:justify-between">
				<Button variant="ghost" onclick={() => showRegistrationModal = false}>Cancel</Button>
				<Button type="button" class="bg-primary hover:bg-primary/90 font-bold text-primary-foreground" onclick={handleRegister}>Confirm Registration</Button>
			</Dialog.Footer>
		{/if}
	</Dialog.Content>
</Dialog.Root>
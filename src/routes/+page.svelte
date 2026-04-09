<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Card from '$lib/components/ui/card';
	import { Brain, Zap, GitMerge, Eye, Users, Trophy, Target, ChevronRight, Download } from '@lucide/svelte';

	const features = [
		{
			title: 'ШІ Драфт та Балансування Сітки',
			description: 'Наш ШІ балансує сітки Single та Double Elimination на основі MMR команди та надає стратегічні рекомендації щодо драфту.',
			icon: Brain
		},
		{
			title: 'Безпечні Автоматичні Виплати',
			description: 'Працює на базі Stripe. Призові фонди розподіляються безпечно та миттєво на ваш внутрішній баланс платформи.',
			icon: Zap
		},
		{
			title: 'ШІ Антифрод та Перевірка Матчів',
			description: 'Результати миттєво перевіряються через Steam API. Наша ШІ антифрод-система аналізує дані матчу для забезпечення 100% чесної гри.',
			icon: GitMerge
		},
		{
			title: 'Прогнози Глядачів Наживо',
			description: 'Глядачі можуть робити прогнози на живі матчі використовуючи внутрішню валюту з динамічними коефіцієнтами, що розраховуються в реальному часі.',
			icon: Eye
		}
	];

	const stats = [
		{ label: 'Активних Гравців', value: '15,000+', icon: Users },
		{ label: 'Призових Розіграно', value: '$2.5M+', icon: Trophy },
		{ label: 'Зіграно Матчів', value: '10,000+', icon: Target }
	];

	const tournaments = [
		{
			id: 1,
			title: 'Осінній Кубок Dota',
			organizer: 'Офіційний DotaGrid',
			orgAvatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=dg',
			isOfficial: true,
			status: 'Реєстрація',
			statusColor: 'default',
			prize: '$10,000',
			slots: '14/16 Команд',
			date: '15 Жовт - 20 Жовт',
			image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop'
		},
		{
			id: 2,
			title: 'Щотижнева Битва #45',
			organizer: 'Спільнота',
			orgAvatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=comm',
			isOfficial: false,
			status: 'Наживо',
			statusColor: 'destructive',
			prize: '$500',
			slots: '8/8 Команд',
			date: '10 Жовт (Сьогодні)',
			image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop'
		},
		{
			id: 3,
			title: 'Кваліфікації Весняного Мейджору',
			organizer: 'ESL Masters',
			orgAvatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=esl',
			isOfficial: false,
			status: 'Незабаром',
			statusColor: 'secondary',
			prize: '$50,000',
			slots: '0/32 Команд',
			date: '01 Лист - 15 Лист',
			image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600&auto=format&fit=crop'
		}
	];
</script>

<div class="flex flex-col gap-24 pb-24">
	<!-- Hero Section -->
	<section class="relative pt-24 pb-36 overflow-hidden">
		<!-- Hero Background Image -->
		<div class="absolute inset-0 z-0">
			<img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1920&auto=format&fit=crop" alt="Esports Background" class="w-full h-full object-cover object-center opacity-40">
		</div>
		<!-- Dark Overlay Gradient -->
		<div class="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/30 via-background/90 to-background"></div>
		
		<div class="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
			<Badge variant="outline" class="mb-6 border-primary/50 bg-background/50 text-primary uppercase tracking-wider backdrop-blur-sm">
				Новий Сезон Розпочато
			</Badge>
			
			<h1 class="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl drop-shadow-lg text-white">
				Нове Покоління <span class="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">Кіберспортивних Турнірів</span>
			</h1>
			
			<p class="text-xl md:text-2xl text-muted-foreground/90 mb-10 max-w-2xl text-balance font-medium leading-relaxed drop-shadow">
				Приєднуйтесь до найсучаснішої змагальної платформи Dota 2. ШІ-збалансовані сітки, автоматична перевірка матчів через Steam API та безпечні миттєві виплати.
			</p>
			
			<div class="flex flex-col sm:flex-row gap-4">
				<Button size="lg" class="text-lg px-8 h-14 bg-primary hover:bg-primary/90 text-primary-foreground">
					Створити Команду <ChevronRight class="ml-2 h-5 w-5" />
				</Button>
				<Button size="lg" variant="outline" class="text-lg px-8 h-14 border-primary/20 hover:bg-primary/10">
					Огляд Турнірів
				</Button>
			</div>
		</div>
	</section>

	<!-- Stats Strip -->
	<section class="border-y border-border/40 bg-card/30 backdrop-blur-sm -mt-20 relative z-20">
		<div class="container mx-auto px-4 md:px-6 py-10">
			<div class="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border/40">
				{#each stats as stat (stat.label)}
					{@const Icon = stat.icon}
					<div class="flex flex-col items-center justify-center pt-8 md:pt-0">
						<div class="flex items-center justify-center p-3 rounded-full bg-primary/10 mb-4 text-primary">
							<Icon class="w-6 h-6" />
						</div>
						<h3 class="text-4xl font-bold tracking-tighter mb-2">{stat.value}</h3>
						<p class="text-muted-foreground font-medium uppercase tracking-wider text-sm">{stat.label}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section class="container mx-auto px-4 md:px-6">
		<div class="text-center mb-16">
			<h2 class="text-3xl md:text-5xl font-bold mb-4">Можливості Платформи</h2>
			<p class="text-lg text-muted-foreground max-w-2xl mx-auto">Усе необхідне для змагань на найвищому рівні, створено спеціально для спільноти Dota 2.</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each features as feature (feature.title)}
				{@const Icon = feature.icon}
				<Card.Root class="border-border/40 bg-card hover:bg-secondary/40 transition-colors duration-300">
					<Card.Header>
						<div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
							<Icon class="w-6 h-6" />
						</div>
						<Card.Title class="text-xl mb-2">{feature.title}</Card.Title>
					</Card.Header>
					<Card.Content>
						<Card.Description class="text-base text-muted-foreground/80 leading-relaxed">
							{feature.description}
						</Card.Description>
					</Card.Content>
				</Card.Root>
			{/each}
		</div>
	</section>

	<!-- Tournaments Section -->
	<section class="container mx-auto px-4 md:px-6">
		<div class="flex items-center justify-between mb-12">
			<div>
				<h2 class="text-3xl md:text-5xl font-bold mb-2">Наживо та Незабаром</h2>
				<p class="text-muted-foreground">Зареєструйте свою команду на наступну велику подію.</p>
			</div>
			<Button variant="ghost" class="hidden md:flex">Переглянути Всі <ChevronRight class="ml-2 h-4 w-4" /></Button>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			{#each tournaments as tourney (tourney.id)}
				<Card.Root class="overflow-hidden border-border/40 bg-card flex flex-col group">
					<div class="relative h-48 overflow-hidden">
						<div class="absolute inset-0 bg-black/40 z-10 transition-opacity group-hover:opacity-20"></div>
						<img src={tourney.image} alt={tourney.title} class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
						<div class="absolute top-4 right-4 z-20">
							<Badge variant={tourney.statusColor as "default" | "destructive" | "secondary" | "outline"} class="px-3 py-1 text-xs font-semibold shadow-xl uppercase tracking-wider backdrop-blur-md">
								{tourney.status}
							</Badge>
						</div>
					</div>
					<Card.Header>
						<Card.Title class="text-xl mt-2">{tourney.title}</Card.Title>
						<Card.Description class="flex justify-between items-center mt-1">
							<span class="text-primary font-medium">{tourney.date}</span>
						</Card.Description>
						<div class="flex items-center gap-2 mt-3 pt-2 border-t border-border/30">
							<img src={tourney.orgAvatar} alt="organizer" class="w-6 h-6 rounded-md bg-secondary/50">
							<div class="text-xs">
								<span class="text-muted-foreground mr-1">Організатор</span>
								<span class="font-bold text-foreground">{tourney.organizer}</span>
								{#if tourney.isOfficial}
									<Badge variant="outline" class="ml-1 text-[10px] px-1 py-0 h-4 border-primary text-primary">Офіційний</Badge>
								{/if}
							</div>
						</div>
					</Card.Header>
					<Card.Content class="flex-1">
						<div class="flex justify-between items-center py-3 border-y border-border/30 mb-4">
							<div class="flex flex-col">
								<span class="text-xs text-muted-foreground uppercase font-semibold">Призовий Фонд</span>
								<span class="text-xl font-bold text-accent">{tourney.prize}</span>
							</div>
							<div class="flex flex-col text-right">
								<span class="text-xs text-muted-foreground uppercase font-semibold">Місця</span>
								<span class="text-lg font-bold">{tourney.slots}</span>
							</div>
						</div>
					</Card.Content>
					<Card.Footer>
						<Button class="w-full font-bold" variant={tourney.status === 'Наживо' ? 'secondary' : 'default'} disabled={tourney.status === 'Наживо'}>
							{tourney.status === 'Наживо' ? 'Дивитись Зараз' : 'Зареєструвати Команду'}
						</Button>
					</Card.Footer>
				</Card.Root>
			{/each}
		</div>
		
		<div class="mt-8 text-center md:hidden">
			<Button variant="outline" class="w-full">Переглянути Всі Турніри</Button>
		</div>
	</section>
</div>

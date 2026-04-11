<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import * as Avatar from '$lib/components/ui/avatar';
	import { Bell, Sword, User, Settings, LogOut, Wallet, Menu, Sun, Moon } from '@lucide/svelte';
	import { auth } from '$lib/stores/auth.svelte';
	import { goto } from '$app/navigation';
	import { ModeWatcher, toggleMode } from 'mode-watcher';

	let { children } = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<svelte:head>
	<link rel="icon" href={favicon} />
	<title>DotaGrid | Платформа Кіберспортивних Турнірів</title>
</svelte:head>

<ModeWatcher defaultMode="system" />

<div class="relative flex min-h-screen flex-col bg-background text-foreground">
	<!-- Navbar -->
	<header
		class="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60"
	>
		<div class="container mx-auto flex h-16 items-center px-4 md:px-6">
			<!-- Logo -->
			<a href="/" class="mr-6 flex items-center gap-2">
				<Sword class="h-6 w-6 text-primary" />
				<span class="text-xl font-bold tracking-tight">DotaGrid</span>
			</a>

			<!-- Desktop Links -->
			<nav class="hidden items-center gap-6 text-sm font-medium md:flex">
				<a href="/tournaments" class="transition-colors hover:text-primary">Турніри</a>
				<a href="/teams" class="transition-colors hover:text-primary">Команди</a>
				<a href="/leaderboard" class="transition-colors hover:text-primary">Рейтинг</a>
				<a href="/download" class="transition-colors hover:text-primary">Завантажити</a>
			</nav>

			<!-- Right Side Actions -->
			<div class="ml-auto flex items-center gap-4">
				{#if auth.isLoggedIn}
					<!-- Logged In State -->
					<div class="mr-2 hidden items-center gap-2 sm:flex">
						<Wallet class="h-4 w-4 text-accent" />
						<span class="text-sm font-bold text-accent">$50.00</span>
					</div>

					<Button variant="ghost" size="icon" class="relative rounded-full">
						<Bell class="h-5 w-5" />
						<Badge
							class="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary p-0 text-primary-foreground"
							>3</Badge
						>
					</Button>

					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Button {...props} variant="ghost" class="relative h-9 w-9 rounded-full">
									<Avatar.Root class="h-9 w-9 border border-border/50">
										<Avatar.Image
											src="https://api.dicebear.com/7.x/avataaars/svg?seed=megared"
											alt="Аватар Користувача"
										/>
										<Avatar.Fallback>MR</Avatar.Fallback>
									</Avatar.Root>
								</Button>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content
							align="end"
							class="z-50 w-56 border border-border/50 bg-popover shadow-xl"
						>
							<DropdownMenu.Label class="font-normal">
								<div class="flex flex-col space-y-1">
									<p class="text-sm leading-none font-medium">MegaRed</p>
									<p class="text-xs leading-none text-muted-foreground">megared@example.com</p>
								</div>
							</DropdownMenu.Label>
							<DropdownMenu.Separator />
							<DropdownMenu.Group>
								<DropdownMenu.Item onSelect={() => goto('/dashboard')}>
									<User class="mr-2 h-4 w-4" />
									<span>Профіль та Панель</span>
								</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => goto('/bets')}>
									<Wallet class="mr-2 h-4 w-4" />
									<span>Мої Ставки</span>
								</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => goto('/dashboard?tab=team')}>
									<Sword class="mr-2 h-4 w-4" />
									<span>Моя Команда</span>
								</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => goto('/dashboard')}>
									<Settings class="mr-2 h-4 w-4" />
									<span>Налаштування</span>
								</DropdownMenu.Item>
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Item onclick={() => (auth.isLoggedIn = false)}>
								<LogOut class="mr-2 h-4 w-4" />
								<span>Вийти</span>
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				{:else}
					<!-- Logged Out State -->
					<div class="hidden gap-2 sm:inline-flex">
						<Button variant="ghost" href="/login">Увійти</Button>
						<Button href="/signup">Реєстрація</Button>
					</div>

					<!-- Mobile Auth -->
					<div class="sm:hidden">
						<Button variant="outline" size="sm" href="/login">Увійти</Button>
					</div>
				{/if}

				<!-- Theme Toggle -->
				<Button
					variant="ghost"
					size="icon"
					onclick={toggleMode}
					class="relative shrink-0 rounded-full"
				>
					<Sun class="h-5 w-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
					<Moon
						class="absolute h-5 w-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
					/>
					<span class="sr-only">Змінити тему</span>
				</Button>

				<!-- Mobile Menu Toggle (Mock) -->
				<Button variant="ghost" size="icon" class="md:hidden">
					<Menu class="h-5 w-5" />
				</Button>
			</div>
		</div>
	</header>

	<!-- Main Content -->
	<main class="flex-1">
		{@render children()}
	</main>

	<!-- Footer -->
	<footer class="mt-auto border-t border-border/40 bg-background py-8 md:py-12">
		<div class="container mx-auto px-4 md:px-6">
			<div class="grid grid-cols-2 gap-8 md:grid-cols-4">
				<div class="col-span-2">
					<a href="/" class="mb-4 flex items-center gap-2">
						<Sword class="h-6 w-6 text-primary" />
						<span class="text-xl font-bold tracking-tight">DotaGrid</span>
					</a>
					<p class="max-w-xs text-sm text-muted-foreground">
						Найкраща платформа кіберспортивних турнірів для Dota 2. ШІ-матчмейкінг, автоматичні
						сітки та миттєві крипто-виплати.
					</p>
				</div>
				<div>
					<h3 class="mb-4 font-semibold">Платформа</h3>
					<ul class="space-y-2 text-sm text-muted-foreground">
						<li>
							<a href="/tournaments" class="transition-colors hover:text-primary">Турніри</a>
						</li>
						<li>
							<a href="/leaderboard" class="transition-colors hover:text-primary">Рейтинг</a>
						</li>
						<li>
							<a href="/teams" class="transition-colors hover:text-primary">Команди</a>
						</li>
						<li>
							<a href="/download" class="transition-colors hover:text-primary"
								>Завантажити Додаток</a
							>
						</li>
					</ul>
				</div>
				<div>
					<h3 class="mb-4 font-semibold">Правова інформація</h3>
					<ul class="space-y-2 text-sm text-muted-foreground">
						<li>
							<a href="/terms" class="transition-colors hover:text-primary">Умови Використання</a>
						</li>
						<li>
							<a href="/privacy" class="transition-colors hover:text-primary"
								>Політика Конфіденційності</a
							>
						</li>
						<li>
							<a href="/rules" class="transition-colors hover:text-primary">Правила Турнірів</a>
						</li>
					</ul>
				</div>
			</div>
			<div class="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
				&copy; {new Date().getFullYear()} DotaGrid. Всі права захищено.
			</div>
		</div>
	</footer>
</div>

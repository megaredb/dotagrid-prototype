<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { Smartphone, QrCode, Bell, CheckCircle2, Zap, BarChart2, Download, Shield, Star } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Завантажити Додаток Android | DotaGrid</title>
	<meta name="description" content="Завантажте Android-додаток DotaGrid — отримуйте push-сповіщення про готовність, сповіщення про матчі та живі результати прямо на телефон." />
</svelte:head>

<div class="w-full">
	<!-- Hero Section -->
	<div class="relative w-full overflow-hidden py-20 md:py-32">
		<div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
		<div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
		
		<div class="container mx-auto px-6 max-w-6xl relative z-10">
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
				<!-- Left Content -->
				<div>
					<div class="flex items-center gap-2 mb-6">
						<Badge variant="outline" class="border-primary/50 text-primary bg-primary/10 px-4 py-1 font-bold uppercase tracking-wider text-xs">
							Android · APK v2.4.1
						</Badge>
						<Badge variant="outline" class="border-green-500/50 text-green-400 bg-green-500/10 px-3 py-1 text-xs font-semibold">
							Безкоштовне Завантаження
						</Badge>
					</div>

					<h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
						DotaGrid <br/>
						<span class="text-primary">Мобільний Додаток</span>
					</h1>
					<p class="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
						Залишайтесь у грі, де б ви не були. Сповіщення про матчі в реальному часі, миттєві перевірки готовності та живі результати — все у вашій кишені.
					</p>

					<div class="flex flex-col sm:flex-row gap-4 mb-10">
						<Button size="lg" class="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base px-8 shadow-lg shadow-primary/25 flex-1 sm:flex-none">
							<Download class="w-5 h-5 mr-2" />
							Завантажити APK
						</Button>
						<Button size="lg" variant="outline" class="font-semibold text-base flex-1 sm:flex-none">
							<Shield class="w-5 h-5 mr-2" />
							Перевірити Хеш
						</Button>
					</div>

					<div class="flex items-center gap-6 text-sm text-muted-foreground">
						<span class="flex items-center gap-1.5"><CheckCircle2 class="w-4 h-4 text-green-400" /> Android 8.0+</span>
						<span class="flex items-center gap-1.5"><CheckCircle2 class="w-4 h-4 text-green-400" /> 24 МБ</span>
						<span class="flex items-center gap-1.5"><CheckCircle2 class="w-4 h-4 text-green-400" /> Без реклами</span>
					</div>
				</div>

				<!-- Right: QR Code -->
				<div class="flex justify-center lg:justify-end">
					<div class="relative">
						<!-- Glow effect -->
						<div class="absolute inset-0 bg-primary/20 rounded-3xl blur-2xl scale-110 pointer-events-none"></div>
						
						<Card.Root class="relative bg-card border-border/50 border-2 rounded-3xl shadow-2xl overflow-hidden w-72">
							<!-- Phone chrome top -->
							<div class="bg-secondary/50 px-4 pt-4 pb-3 flex items-center justify-between border-b border-border/30">
								<div class="flex gap-1.5">
									<div class="w-2 h-2 rounded-full bg-red-400"></div>
									<div class="w-2 h-2 rounded-full bg-yellow-400"></div>
									<div class="w-2 h-2 rounded-full bg-green-400"></div>
								</div>
								<div class="flex items-center gap-1.5">
									<Smartphone class="w-4 h-4 text-primary" />
									<span class="text-xs font-bold text-primary">DotaGrid</span>
								</div>
								<div class="w-12"></div>
							</div>

							<Card.Content class="p-6 flex flex-col items-center gap-4">
								<div class="p-2 bg-white rounded-xl shadow-inner w-40 h-40 flex items-center justify-center">
									<!-- SVG QR Code Mock -->
									<svg viewBox="0 0 100 100" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
										<rect x="5" y="5" width="30" height="30" rx="3" stroke="#000" stroke-width="4" fill="none"/>
										<rect x="10" y="10" width="20" height="20" rx="1" fill="#000"/>
										<rect x="65" y="5" width="30" height="30" rx="3" stroke="#000" stroke-width="4" fill="none"/>
										<rect x="70" y="10" width="20" height="20" rx="1" fill="#000"/>
										<rect x="5" y="65" width="30" height="30" rx="3" stroke="#000" stroke-width="4" fill="none"/>
										<rect x="10" y="70" width="20" height="20" rx="1" fill="#000"/>
										<rect x="40" y="5" width="5" height="5" fill="#000"/>
										<rect x="50" y="5" width="5" height="5" fill="#000"/>
										<rect x="40" y="15" width="5" height="5" fill="#000"/>
										<rect x="55" y="15" width="5" height="5" fill="#000"/>
										<rect x="45" y="25" width="5" height="5" fill="#000"/>
										<rect x="50" y="35" width="5" height="5" fill="#000"/>
										<rect x="5" y="40" width="5" height="5" fill="#000"/>
										<rect x="15" y="40" width="5" height="5" fill="#000"/>
										<rect x="35" y="40" width="5" height="5" fill="#000"/>
										<rect x="45" y="40" width="5" height="5" fill="#000"/>
										<rect x="55" y="40" width="5" height="5" fill="#000"/>
										<rect x="65" y="40" width="5" height="5" fill="#000"/>
										<rect x="80" y="40" width="5" height="5" fill="#000"/>
										<rect x="90" y="40" width="5" height="5" fill="#000"/>
										<rect x="5" y="50" width="5" height="5" fill="#000"/>
										<rect x="20" y="50" width="5" height="5" fill="#000"/>
										<rect x="40" y="50" width="5" height="5" fill="#000"/>
										<rect x="60" y="50" width="5" height="5" fill="#000"/>
										<rect x="75" y="50" width="5" height="5" fill="#000"/>
										<rect x="90" y="50" width="5" height="5" fill="#000"/>
										<rect x="5" y="55" width="5" height="5" fill="#000"/>
										<rect x="45" y="55" width="5" height="5" fill="#000"/>
										<rect x="55" y="55" width="5" height="5" fill="#000"/>
										<rect x="70" y="55" width="5" height="5" fill="#000"/>
										<rect x="40" y="65" width="5" height="5" fill="#000"/>
										<rect x="55" y="65" width="5" height="5" fill="#000"/>
										<rect x="65" y="65" width="5" height="5" fill="#000"/>
										<rect x="75" y="65" width="5" height="5" fill="#000"/>
										<rect x="85" y="65" width="5" height="5" fill="#000"/>
										<rect x="40" y="75" width="5" height="5" fill="#000"/>
										<rect x="50" y="75" width="5" height="5" fill="#000"/>
										<rect x="65" y="75" width="5" height="5" fill="#000"/>
										<rect x="80" y="75" width="5" height="5" fill="#000"/>
										<rect x="90" y="75" width="5" height="5" fill="#000"/>
										<rect x="45" y="85" width="5" height="5" fill="#000"/>
										<rect x="55" y="85" width="5" height="5" fill="#000"/>
										<rect x="70" y="85" width="5" height="5" fill="#000"/>
										<rect x="85" y="85" width="5" height="5" fill="#000"/>
										<rect x="90" y="90" width="5" height="5" fill="#000"/>
										<!-- Center logo area -->
										<rect x="44" y="44" width="12" height="12" rx="2" fill="#6366f1"/>
									</svg>
								</div>

								<div class="text-center">
									<p class="font-bold text-sm">Відскануйте для завантаження</p>
									<p class="text-xs text-muted-foreground mt-0.5">або натисніть кнопку вище</p>
								</div>

								<div class="flex items-center gap-1">
									{#each { length: 5 } as _, i (i)}
										<Star class="w-3.5 h-3.5 fill-accent text-accent" />
									{/each}
									<span class="text-xs text-muted-foreground ml-1">4.8 (2.4k)</span>
								</div>
							</Card.Content>
						</Card.Root>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Features Grid -->
	<div class="container mx-auto px-6 max-w-6xl pb-20">
		<div class="text-center mb-12">
			<h2 class="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">Усе необхідне, завжди з вами</h2>
			<p class="text-muted-foreground text-lg max-w-xl mx-auto">Мобільний додаток DotaGrid створений для гравців змагального рівня Dota 2, які не можуть дозволити собі пропустити жодного моменту.</p>
		</div>

		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
			<Card.Root class="bg-card border-border/40 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-primary/15 border border-primary/30 group-hover:bg-primary/25 transition-colors">
						<Bell class="w-6 h-6 text-primary" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Push-Сповіщення</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">Ніколи не пропускайте початок матчу, запрошення в лобі чи сповіщення про результати — навіть коли додаток закрито.</p>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-accent/15 border border-accent/30 group-hover:bg-accent/25 transition-colors">
						<CheckCircle2 class="w-6 h-6 text-accent" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Перевірка Готовності</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">Підтвердьте свою присутність у турнірному лобі прямо з додатку в один дотик.</p>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 hover:border-green-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-green-500/15 border border-green-500/30 group-hover:bg-green-500/25 transition-colors">
						<Zap class="w-6 h-6 text-green-400" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Живі Результати</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">Слідкуйте за матчами вашої турнірної сітки з оновленнями результатів у реальному часі завдяки Steam API.</p>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 hover:border-blue-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-blue-500/15 border border-blue-500/30 group-hover:bg-blue-500/25 transition-colors">
						<BarChart2 class="w-6 h-6 text-blue-400" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Аналітика Матчів</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">Переглядайте післяматчеву статистику KDA, графіки GPM/XPM та результати команди.</p>
					</div>
				</Card.Content>
			</Card.Root>
		</div>

		<!-- CTA Section -->
		<Card.Root class="bg-card border-primary/30 border-2 relative overflow-hidden">
			<div class="absolute inset-0 bg-[radial-gradient(ellipse_at_left,var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none"></div>
			<Card.Content class="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
				<div>
					<div class="flex items-center gap-2 mb-3">
						<QrCode class="w-5 h-5 text-primary" />
						<span class="text-sm font-bold text-primary uppercase tracking-wider">Лише Android · Android 8.0+</span>
					</div>
					<h3 class="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">Готові змагатися з мобільного?</h3>
					<p class="text-muted-foreground max-w-md">Завантажте APK DotaGrid безпосередньо — Play Store не потрібен. Версії для iOS та Play Store з'являться у наступному релізі (SR-2).</p>
				</div>
				<div class="flex gap-4 shrink-0">
					<Button size="lg" class="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 shadow-lg shadow-primary/25">
						<Download class="w-5 h-5 mr-2" /> Завантажити APK
					</Button>
				</div>
			</Card.Content>
		</Card.Root>
	</div>
</div>

<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { Smartphone, QrCode, Bell, CheckCircle2, Zap, BarChart2, Download, Shield, Star } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Download Android App | DotaGrid</title>
	<meta name="description" content="Download the DotaGrid Android app — get push notifications for ready-checks, match alerts, and live scores directly on your phone." />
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
							Free Download
						</Badge>
					</div>

					<h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
						DotaGrid <br/>
						<span class="text-primary">Mobile App</span>
					</h1>
					<p class="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
						Stay in the game wherever you are. Real-time match notifications, instant ready-checks, and live scores — all in your pocket.
					</p>

					<div class="flex flex-col sm:flex-row gap-4 mb-10">
						<Button size="lg" class="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base px-8 shadow-lg shadow-primary/25 flex-1 sm:flex-none">
							<Download class="w-5 h-5 mr-2" />
							Download APK
						</Button>
						<Button size="lg" variant="outline" class="font-semibold text-base flex-1 sm:flex-none">
							<Shield class="w-5 h-5 mr-2" />
							Verify Checksum
						</Button>
					</div>

					<div class="flex items-center gap-6 text-sm text-muted-foreground">
						<span class="flex items-center gap-1.5"><CheckCircle2 class="w-4 h-4 text-green-400" /> Android 8.0+</span>
						<span class="flex items-center gap-1.5"><CheckCircle2 class="w-4 h-4 text-green-400" /> 24 MB</span>
						<span class="flex items-center gap-1.5"><CheckCircle2 class="w-4 h-4 text-green-400" /> No ads</span>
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
										<!-- QR border squares -->
										<rect x="5" y="5" width="30" height="30" rx="3" stroke="#000" stroke-width="4" fill="none"/>
										<rect x="10" y="10" width="20" height="20" rx="1" fill="#000"/>
										<rect x="65" y="5" width="30" height="30" rx="3" stroke="#000" stroke-width="4" fill="none"/>
										<rect x="70" y="10" width="20" height="20" rx="1" fill="#000"/>
										<rect x="5" y="65" width="30" height="30" rx="3" stroke="#000" stroke-width="4" fill="none"/>
										<rect x="10" y="70" width="20" height="20" rx="1" fill="#000"/>
										<!-- QR data dots pattern -->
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
									<p class="font-bold text-sm">Scan to download</p>
									<p class="text-xs text-muted-foreground mt-0.5">or tap the button above</p>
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
			<h2 class="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">Everything you need, on the go</h2>
			<p class="text-muted-foreground text-lg max-w-xl mx-auto">The DotaGrid mobile experience is built for competitive Dota 2 players who can't afford to miss a beat.</p>
		</div>

		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
			<Card.Root class="bg-card border-border/40 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-primary/15 border border-primary/30 group-hover:bg-primary/25 transition-colors">
						<Bell class="w-6 h-6 text-primary" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Push Notifications</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">Never miss a match start, lobby invite, or result alert — even with the app closed.</p>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-accent/15 border border-accent/30 group-hover:bg-accent/25 transition-colors">
						<CheckCircle2 class="w-6 h-6 text-accent" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Ready-Check</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">Confirm your presence in the tournament lobby directly from the app in one tap.</p>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 hover:border-green-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-green-500/15 border border-green-500/30 group-hover:bg-green-500/25 transition-colors">
						<Zap class="w-6 h-6 text-green-400" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Live Scores</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">Follow your tournament bracket matches with real-time score updates powered by Steam API.</p>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="bg-card border-border/40 hover:border-blue-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 group">
				<Card.Content class="p-6 flex flex-col items-start gap-4">
					<div class="p-3 rounded-xl bg-blue-500/15 border border-blue-500/30 group-hover:bg-blue-500/25 transition-colors">
						<BarChart2 class="w-6 h-6 text-blue-400" />
					</div>
					<div>
						<h3 class="font-bold text-base mb-1">Match Analytics</h3>
						<p class="text-sm text-muted-foreground leading-relaxed">View post-match KDA breakdowns, GPM/XPM graphs, and team performance stats.</p>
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
						<span class="text-sm font-bold text-primary uppercase tracking-wider">Android Only · Android 8.0+</span>
					</div>
					<h3 class="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">Ready to compete on mobile?</h3>
					<p class="text-muted-foreground max-w-md">Download the DotaGrid APK directly — no Play Store required. iOS and Play Store versions are coming in a future release (SR-2).</p>
				</div>
				<div class="flex gap-4 shrink-0">
					<Button size="lg" class="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 shadow-lg shadow-primary/25">
						<Download class="w-5 h-5 mr-2" /> Download APK
					</Button>
				</div>
			</Card.Content>
		</Card.Root>
	</div>
</div>

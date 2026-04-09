<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Badge } from '$lib/components/ui/badge';
  import { Input } from '$lib/components/ui/input';
  import { Search, Trophy, Filter, MapPin, Users, Coins } from '@lucide/svelte';

  const tournaments = [
      { id: 1, title: 'Осінній Кубок Dota', org: 'Офіційний DotaGrid', prize: '$10,000', format: '5v5', region: 'Європа', status: 'Реєстрація', date: '15 Жовт - 20 Жовт' },
      { id: 2, title: 'Щотижнева Битва #45', org: 'Спільнота', prize: '$500', format: '5v5', region: 'Пн. Америка Схід', status: 'Наживо', date: '10 Жовт' },
      { id: 3, title: 'SoloMid Showdown', org: 'ESL Masters', prize: '$2,000', format: '1v1', region: 'Світ', status: 'Незабаром', date: '01 Лист' },
      { id: 4, title: 'Аматорська Ліга Сезон 3', org: 'Офіційний DotaGrid', prize: '$5,000', format: '5v5', region: 'Південно-Східна Азія', status: 'Реєстрація', date: '05 Груд - 20 Груд' },
      { id: 5, title: 'Нічна Випадкова Бійка', org: 'Night Owls', prize: '$100', format: '5v5', region: 'СНД', status: 'Реєстрація', date: 'Завтра' },
      { id: 6, title: 'Pro-Am Invitational', org: 'Tier 1 Gaming', prize: '$25,000', format: '5v5', region: 'Європа', status: 'Незабаром', date: '10 Січ' }
  ];
</script>

<svelte:head>
  <title>Турніри | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-7xl py-12">
    <div class="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-6">
        <div>
            <h1 class="text-4xl font-extrabold tracking-tight mb-2">Турніри</h1>
            <p class="text-lg text-muted-foreground">Знайдіть та приєднайтесь до ідеального змагання для вашого рівня навичок.</p>
        </div>
        <Button size="lg" class="bg-primary hidden md:flex font-bold hover:scale-105 transition-transform"><Trophy class="w-5 h-5 mr-2"/> Створити Турнір</Button>
    </div>

    <!-- Filters Bar -->
    <div class="bg-card border border-border/50 rounded-xl p-4 flex flex-col md:flex-row items-center gap-4 mb-10 shadow-lg">
        <div class="relative w-full md:w-96">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input type="text" placeholder="Пошук турнірів..." class="w-full pl-9 bg-background/50 border-border/50" />
        </div>
        <div class="h-8 w-px bg-border/50 hidden md:block"></div>
        
        <div class="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <div class="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap"><Filter class="w-4 h-4"/> Фільтри:</div>
            
            <select class="h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md text-sm cursor-pointer outline-none focus:ring-2 focus:ring-primary w-[140px]">
                <option value="any">Будь-який приз</option>
                <option value="high">$10k+ (Pro)</option>
                <option value="med">$1k - $10k</option>
                <option value="low">Менше $1k</option>
            </select>

            <select class="h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md text-sm cursor-pointer outline-none focus:ring-2 focus:ring-primary w-[140px]">
                <option value="any">Глобально</option>
                <option value="eu">Європа</option>
                <option value="na">Північна Америка</option>
                <option value="sea">Південно-Східна Азія</option>
            </select>

            <select class="h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md text-sm cursor-pointer outline-none focus:ring-2 focus:ring-primary w-[140px]">
                <option value="any">Відкриті</option>
                <option value="pro">Pro (7k+)</option>
                <option value="amateur">Аматори (&lt;5k)</option>
            </select>
        </div>
    </div>

    <!-- Tournaments Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {#each tournaments as t (t.id)}
            <a href="/tournaments/{t.id}" class="block group">
                <Card.Root class="bg-card border-border/40 shadow-sm group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(var(--color-primary),0.15)] transition-all flex flex-col h-full relative overflow-hidden">
                    {#if t.status === 'Наживо'}
                        <div class="absolute inset-x-0 top-0 h-1 bg-red-500 shadow-[0_0_10px_rgba(255,0,0,0.8)]"></div>
                    {/if}
                    <Card.Header class="pb-3 border-b border-border/30">
                        <div class="flex justify-between items-start mb-2">
                            <Badge variant={t.status === 'Наживо' ? 'destructive' : t.status === 'Реєстрація' ? 'default' : 'secondary'} class={t.status === 'Наживо' ? 'animate-pulse' : ''}>{t.status}</Badge>
                            <span class="text-sm font-bold text-accent">{t.date}</span>
                        </div>
                        <Card.Title class="text-xl group-hover:text-primary transition-colors">{t.title}</Card.Title>
                        <Card.Description>Організатор <span class="font-bold text-foreground">{t.org}</span></Card.Description>
                    </Card.Header>
                    <Card.Content class="py-4 flex-1">
                        <div class="grid grid-cols-3 gap-2">
                            <div class="flex flex-col items-center justify-center p-2 bg-secondary/20 rounded-lg">
                                <Coins class="w-4 h-4 text-muted-foreground mb-1" />
                                <span class="font-bold text-sm">{t.prize}</span>
                            </div>
                            <div class="flex flex-col items-center justify-center p-2 bg-secondary/20 rounded-lg">
                                <Users class="w-4 h-4 text-muted-foreground mb-1" />
                                <span class="font-bold text-sm">{t.format}</span>
                            </div>
                            <div class="flex flex-col items-center justify-center p-2 bg-secondary/20 rounded-lg text-center">
                                <MapPin class="w-4 h-4 text-muted-foreground mb-1" />
                                <span class="font-bold text-sm truncate w-full">{t.region}</span>
                            </div>
                        </div>
                    </Card.Content>
                </Card.Root>
            </a>
        {/each}
    </div>
</div>

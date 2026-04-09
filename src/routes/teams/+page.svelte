<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import * as Dialog from '$lib/components/ui/dialog';
  import * as Avatar from '$lib/components/ui/avatar';
  import { Button } from '$lib/components/ui/button';
  import { Badge } from '$lib/components/ui/badge';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Users, Plus, Send, Shield, Gamepad, ArrowRight, Search } from '@lucide/svelte';

  const lfgPosts = [
      { id: 1, title: 'Потрібен 4/5 для Autumn Cup', author: 'ArteezyFan', mmr: '4500+', desc: 'Граємо агресивно, шукаємо сапорта зі зв\'язком. Тренування щодня о 20:00.' },
      { id: 2, title: 'Соло Офлейнер шукає серйозний стак', author: 'DarkSeerGod', mmr: '6000', desc: 'Колишній гравець Tier 3. Широкий пул героїв. Можу грати щодня.' },
      { id: 3, title: 'Граємо для фану в п\'ятницю', author: 'ChillDude', mmr: 'Будь-який', desc: 'Просто шукаю 4 гравців, щоб розважитись і, можливо, приєднатись до турніру низького рівня.' }
  ];

  const existingTeams = [
      { id: 1, name: 'The Internationals', players: 5, mmr: '7500 Сер.', avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=t1' },
      { id: 2, name: 'Liquid Amateurs', players: 4, mmr: '4200 Сер.', avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=liq' },
      { id: 3, name: 'Team Secret Academy', players: 5, mmr: '8000 Сер.', avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=sec' },
      { id: 4, name: 'Weekend Warriors', players: 3, mmr: '2500 Сер.', avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=week' }
  ];
</script>

<svelte:head>
  <title>Команди та LFG | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-7xl py-12">
    <div class="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-6">
        <div>
            <h1 class="text-4xl font-extrabold tracking-tight mb-2">Команди та LFG</h1>
            <p class="text-lg text-muted-foreground">Знайдіть тіммейтів або перегляньте існуючі склади.</p>
        </div>
        
        <Dialog.Root>
            <Dialog.Trigger class="inline-flex items-center justify-center rounded-md ring-offset-background disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground h-11 px-8 font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/20">
                <Plus class="w-5 h-5 mr-2"/> Створити Команду
            </Dialog.Trigger>
            <Dialog.Content class="sm:max-w-[425px] bg-popover border-border/50 z-50 shadow-2xl">
                <Dialog.Header>
                    <Dialog.Title>Створити Нову Команду</Dialog.Title>
                    <Dialog.Description>Зберіть склад, щоб почати змагатися в турнірах.</Dialog.Description>
                </Dialog.Header>
                <div class="grid gap-4 py-4">
                    <div class="grid w-full items-center gap-1.5">
                        <Label for="teamName">Назва Команди</Label>
                        <Input id="teamName" placeholder="напр. The Internationals" class="bg-background/50" />
                    </div>
                    <div class="grid w-full items-center gap-1.5">
                        <Label for="logo">Логотип Команди (Необов'язково)</Label>
                        <Input id="logo" type="file" class="bg-background/50 cursor-pointer" />
                    </div>
                </div>
                <Dialog.Footer>
                    <Button type="submit" class="w-full font-bold">Створити Команду</Button>
                </Dialog.Footer>
            </Dialog.Content>
        </Dialog.Root>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- LFG Board -->
        <div class="space-y-6">
            <div class="flex items-center justify-between border-b border-border/30 pb-4">
                <h2 class="text-2xl font-bold flex items-center gap-2"><Users class="w-6 h-6 text-primary"/> Дошка LFG</h2>
                <Button variant="outline" size="sm">Опублікувати Оголошення</Button>
            </div>
            
            <div class="space-y-4">
                {#each lfgPosts as post (post.id)}
                    <Card.Root class="bg-card border-border/40 shadow-sm hover:border-primary/30 transition-colors">
                        <Card.Header class="pb-2">
                            <div class="flex justify-between items-start">
                                <div>
                                    <Card.Title class="text-lg">{post.title}</Card.Title>
                                    <p class="text-sm text-muted-foreground mt-1 cursor-pointer hover:text-foreground">Від {post.author}</p>
                                </div>
                                <Badge variant="secondary" class="font-mono">{post.mmr}</Badge>
                            </div>
                        </Card.Header>
                        <Card.Content>
                            <p class="text-sm text-muted-foreground leading-relaxed mb-4">{post.desc}</p>
                            <Button size="sm" class="w-full bg-secondary text-foreground hover:bg-primary/20 hover:text-primary transition-colors border border-transparent hover:border-primary/30">
                                <Send class="w-4 h-4 mr-2" /> Написати
                            </Button>
                        </Card.Content>
                    </Card.Root>
                {/each}
            </div>
        </div>

        <!-- Existing Teams -->
        <div class="space-y-6">
            <div class="flex items-center justify-between border-b border-border/30 pb-4">
                <h2 class="text-2xl font-bold flex items-center gap-2"><Shield class="w-6 h-6 text-accent"/> Сформовані Команди</h2>
                <div class="relative w-48 hidden sm:block">
                    <Search class="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                    <Input type="text" placeholder="Пошук..." class="w-full pl-7 h-8 text-xs bg-background/50 border-border/50" />
                </div>
            </div>

            <div class="flex flex-col gap-3">
                {#each existingTeams as t (t.id)}
                    <div class="flex items-center justify-between p-3 rounded-xl bg-card border border-border/30 shadow-sm hover:bg-secondary/20 hover:border-border/60 transition-all cursor-pointer group">
                        <div class="flex items-center gap-4">
                            <Avatar.Root class="w-12 h-12 border border-border/50 shadow-sm group-hover:border-primary/50 transition-colors">
                                <Avatar.Image src={t.avatar} />
                                <Avatar.Fallback>TM</Avatar.Fallback>
                            </Avatar.Root>
                            <div>
                                <h3 class="font-bold text-lg leading-none mb-2 group-hover:text-primary transition-colors">{t.name}</h3>
                                <div class="flex items-center gap-3 text-xs text-muted-foreground font-medium">
                                    <span class="flex items-center gap-1"><Users class="w-3 h-3"/> {t.players}/5 Гравців</span>
                                    <span class="flex items-center gap-1"><Gamepad class="w-3 h-3"/> {t.mmr}</span>
                                </div>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" class="text-muted-foreground group-hover:text-primary"><ArrowRight class="w-5 h-5"/></Button>
                    </div>
                {/each}
            </div>
        </div>
    </div>
</div>

<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Checkbox } from '$lib/components/ui/checkbox';
  import { Gamepad2, Globe } from '@lucide/svelte';
  import { auth } from '$lib/stores/auth.svelte';
  import { goto } from '$app/navigation';

  function handleSignup() {
    auth.isLoggedIn = true;
    // eslint-disable-next-line svelte/no-navigation-without-resolve
    goto('/dashboard');
  }
</script>

<svelte:head>
  <title>Реєстрація | DotaGrid</title>
</svelte:head>

<div class="container mx-auto flex items-center justify-center min-h-[calc(100vh-160px)] px-4 py-12">
  <Card.Root class="w-full max-w-md bg-card border-border/50 shadow-[0_0_20px_rgba(var(--color-primary),0.05)] border-t-accent border-t-2 relative overflow-hidden">
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none"></div>
    <Card.Header class="space-y-1 text-center relative z-10">
      <Card.Title class="text-3xl font-extrabold tracking-tight">Створити Акаунт</Card.Title>
      <Card.Description>Приєднуйтесь до найкращої турнірної екосистеми Dota 2</Card.Description>
    </Card.Header>
    <Card.Content class="space-y-4 relative z-10">
      <div class="grid grid-cols-2 gap-4">
        <Button variant="outline" class="w-full font-bold hover:text-primary transition-all">
          <Gamepad2 class="mr-2 h-4 w-4" /> Steam
        </Button>
        <Button variant="outline" class="w-full font-bold hover:text-primary transition-all">
          <Globe class="mr-2 h-4 w-4" /> Google
        </Button>
      </div>
      <div class="relative py-2">
        <div class="absolute inset-0 flex items-center">
          <span class="w-full border-t border-border/50"></span>
        </div>
        <div class="relative flex justify-center text-xs uppercase">
          <span class="bg-card px-2 text-muted-foreground font-semibold">Або зареєструйтесь через email</span>
        </div>
      </div>
      <div class="space-y-4">
        <div class="space-y-2">
          <Label for="email">Електронна пошта</Label>
          <Input id="email" type="email" placeholder="player@example.com" class="bg-background/80 border-border/50" />
        </div>
        <div class="space-y-2">
          <Label for="password">Пароль</Label>
          <Input id="password" type="password" class="bg-background/80 border-border/50" />
        </div>
        <div class="flex items-start space-x-2 pt-2">
          <Checkbox id="terms" />
          <Label for="terms" class="text-xs leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-muted-foreground">
            Я погоджуюсь з <button type="button" class="text-primary hover:underline font-normal">Умовами Використання</button> та <button type="button" class="text-primary hover:underline font-normal">Політикою Конфіденційності</button>.
          </Label>
        </div>
        <Button size="lg" class="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold mt-2" onclick={handleSignup}>Реєстрація</Button>
      </div>
    </Card.Content>
    <Card.Footer class="flex flex-col items-center relative z-10 pb-6">
      <p class="text-sm text-muted-foreground mt-2">
        Вже є акаунт? <a href="/login" class="text-accent hover:underline font-bold">Увійти</a>
      </p>
    </Card.Footer>
  </Card.Root>
</div>

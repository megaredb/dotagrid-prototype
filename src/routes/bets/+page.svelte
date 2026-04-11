<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import * as Table from '$lib/components/ui/table';
  import { Button } from '$lib/components/ui/button';
  import { Wallet, TrendingUp, History } from '@lucide/svelte';

  // Mock data for user's bets
  const activeBets = [
    { id: '1', match: 'Team Liquid vs OG', amount: 15.00, odds: '1.8x', selection: 'Team Liquid', status: 'pending', date: '2026-10-15' },
    { id: '2', match: 'Virtus.pro vs Tundra', amount: 5.00, odds: '2.4x', selection: 'Tundra', status: 'pending', date: '2026-10-15' },
  ];

  const pastBets = [
    { id: '101', match: 'Secret vs Nigma', amount: 10.00, odds: '2.1x', selection: 'Secret', status: 'won', payout: 21.00, date: '2026-10-14' },
    { id: '102', match: 'Entity vs Alliance', amount: 20.00, odds: '1.5x', selection: 'Alliance', status: 'lost', payout: 0, date: '2026-10-13' },
    { id: '103', match: 'Navi vs VP', amount: 5.00, odds: '1.9x', selection: 'Navi', status: 'won', payout: 9.50, date: '2026-10-10' },
  ];
</script>

<svelte:head>
  <title>My Bets | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-6 max-w-5xl space-y-8">
  <div class="flex flex-col md:flex-row items-center justify-between">
    <div>
      <h1 class="text-3xl font-extrabold tracking-tight mb-2">My Bets Dashboard</h1>
      <p class="text-muted-foreground">Track your active predictions and betting history.</p>
    </div>
    
    <!-- Balance Summary -->
    <div class="mt-4 md:mt-0 flex gap-4">
      <div class="bg-secondary/40 px-4 py-3 rounded-xl border border-border/50 flex flex-col">
        <span class="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1"><Wallet class="w-3 h-3"/> Active Wagers</span>
        <span class="font-black text-xl text-foreground">$20.00</span>
      </div>
      <div class="bg-primary/10 px-4 py-3 rounded-xl border border-primary/30 flex flex-col">
        <span class="text-xs font-bold text-primary uppercase flex items-center gap-1"><TrendingUp class="w-3 h-3"/> Total Winnings</span>
        <span class="font-black text-xl text-primary">$30.50</span>
      </div>
    </div>
  </div>

  <!-- Active Bets Section -->
  <Card.Root class="bg-card border-border/40 shadow-sm border-t-accent border-t-2">
    <Card.Header>
      <Card.Title class="text-xl flex items-center gap-2 max-w-full">
        <History class="w-5 h-5 text-accent shrink-0" />
        <span class="truncate">Active Predictions</span>
        <Badge variant="outline" class="ml-2 text-accent border-accent/50 bg-accent/10 shrink-0">{activeBets.length}</Badge>
      </Card.Title>
    </Card.Header>
    <Card.Content>
      {#if activeBets.length > 0}
        <Table.Root>
          <Table.Header>
            <Table.Row class="border-border/30">
              <Table.Head>Date</Table.Head>
              <Table.Head>Match</Table.Head>
              <Table.Head>Selection</Table.Head>
              <Table.Head class="text-right">Risk</Table.Head>
              <Table.Head class="text-right">To Win</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {#each activeBets as bet (bet.id)}
              <Table.Row class="border-border/30 hover:bg-secondary/20">
                <Table.Cell class="text-sm text-muted-foreground">{bet.date}</Table.Cell>
                <Table.Cell class="font-bold">{bet.match}</Table.Cell>
                <Table.Cell>
                  <span class="font-semibold text-accent">{bet.selection}</span>
                  <span class="text-xs text-muted-foreground ml-1">@{bet.odds}</span>
                </Table.Cell>
                <Table.Cell class="text-right font-mono font-medium">${bet.amount.toFixed(2)}</Table.Cell>
                <Table.Cell class="text-right font-mono font-bold text-primary">${(bet.amount * parseFloat(bet.odds)).toFixed(2)}</Table.Cell>
              </Table.Row>
            {/each}
          </Table.Body>
        </Table.Root>
      {:else}
        <div class="text-center py-8">
          <p class="text-muted-foreground">You don't have any active bets right now.</p>
          <Button variant="outline" class="mt-4" href="/tournaments">Find Matches to Bet On</Button>
        </div>
      {/if}
    </Card.Content>
  </Card.Root>

  <!-- Past Bets History -->
  <Card.Root class="bg-card border-border/40 shadow-sm">
    <Card.Header>
      <Card.Title class="text-xl">Betting History</Card.Title>
    </Card.Header>
    <Card.Content>
      {#if pastBets.length > 0}
        <Table.Root>
          <Table.Header>
            <Table.Row class="border-border/30">
              <Table.Head>Date</Table.Head>
              <Table.Head>Match</Table.Head>
              <Table.Head>Selection</Table.Head>
              <Table.Head class="text-center">Status</Table.Head>
              <Table.Head class="text-right">Payout</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {#each pastBets as past (past.id)}
              <Table.Row class="border-border/30 hover:bg-secondary/20 transition-colors">
                <Table.Cell class="text-sm text-muted-foreground">{past.date}</Table.Cell>
                <Table.Cell class="font-medium">{past.match}</Table.Cell>
                <Table.Cell>
                  <span class="font-medium">{past.selection}</span>
                  <span class="text-xs text-muted-foreground ml-1">@{past.odds}</span>
                </Table.Cell>
                <Table.Cell class="text-center">
                  {#if past.status === 'won'}
                    <Badge variant="outline" class="text-green-400 border-green-500/50 bg-green-500/10">WON</Badge>
                  {:else}
                    <Badge variant="outline" class="text-red-400 border-red-500/50 bg-red-500/10">LOST</Badge>
                  {/if}
                </Table.Cell>
                <Table.Cell class="text-right font-mono font-bold {past.status === 'won' ? 'text-green-400' : 'text-muted-foreground'}">
                  {#if past.status === 'won'}
                    +${past.payout.toFixed(2)}
                  {:else}
                    -$0.00
                  {/if}
                </Table.Cell>
              </Table.Row>
            {/each}
          </Table.Body>
        </Table.Root>
      {:else}
        <div class="text-center py-8">
          <p class="text-muted-foreground">No completed bets yet.</p>
        </div>
      {/if}
    </Card.Content>
  </Card.Root>
</div>

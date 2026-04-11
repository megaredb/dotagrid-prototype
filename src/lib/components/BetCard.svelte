<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Badge } from '$lib/components/ui/badge';
  import { Info } from '@lucide/svelte';

  interface Props {
    teamA: string;
    teamB: string;
    oddsA: string;
    oddsB: string;
    status: 'open' | 'closed';
  }

  let { teamA, teamB, oddsA, oddsB, status }: Props = $props();

  let selectedTeam = $state<string | null>(null);
  let wagerAmount = $state<string>('');
  let betPlaced = $state(false);

  function placeBet() {
    if (!selectedTeam || !wagerAmount) return;
    
    // In a real app we'd trigger a store/API update here.
    // For prototype we'll just mock the success state.
    betPlaced = true;
    
    // Reset after a brief moment to show success
    setTimeout(() => {
      betPlaced = false;
      wagerAmount = '';
      selectedTeam = null;
    }, 3000);
  }
</script>

<Card.Root class="bg-card border-border/40 shadow-sm border-t-accent border-t-2 mt-4">
  <Card.Header class="pb-2">
    <Card.Title class="text-sm flex items-center justify-between">
      <span>Place Prediction</span>
      {#if status === 'open'}
        <Badge variant="outline" class="text-green-400 border-green-500/50 bg-green-500/10">Open for Bets</Badge>
      {:else}
        <Badge variant="outline" class="text-muted-foreground border-border/50 bg-secondary/50">Predictions Closed</Badge>
      {/if}
    </Card.Title>
  </Card.Header>

  <Card.Content class="space-y-4">
    <!-- Odds Selection -->
    <div class="grid grid-cols-2 gap-3 mt-2">
      <button 
        type="button"
        class="flex flex-col items-center p-3 rounded-lg border transition-all {selectedTeam === teamA ? 'bg-primary/20 border-primary' : 'bg-background/50 border-border/50 hover:border-primary/50'}"
        onclick={() => status === 'open' && (selectedTeam = teamA)}
        disabled={status !== 'open'}
      >
        <span class="font-bold text-sm truncate w-full text-center">{teamA}</span>
        <span class="text-accent font-black">{oddsA}</span>
      </button>

      <button 
        type="button"
        class="flex flex-col items-center p-3 rounded-lg border transition-all {selectedTeam === teamB ? 'bg-primary/20 border-primary' : 'bg-background/50 border-border/50 hover:border-primary/50'}"
        onclick={() => status === 'open' && (selectedTeam = teamB)}
        disabled={status !== 'open'}
      >
        <span class="font-bold text-sm truncate w-full text-center">{teamB}</span>
        <span class="text-accent font-black">{oddsB}</span>
      </button>
    </div>

    <!-- Wager Input -->
    {#if status === 'open'}
      <div class="space-y-2">
        <Label for="wager" class="text-xs text-muted-foreground flex justify-between">
          <span>Wager Amount (USD)</span>
          <span>Balance: $50.00</span>
        </Label>
        <div class="relative">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">$</span>
          <Input 
            id="wager" 
            type="number" 
            placeholder="0.00" 
            bind:value={wagerAmount} 
            max="50"
            class="pl-7 bg-background/60 border-border/50" 
          />
        </div>
      </div>
      
      <div class="pt-2">
        {#if betPlaced}
          <Button class="w-full bg-green-500 hover:bg-green-600 text-white font-bold pointer-events-none">
            Bet Placed Successfully!
          </Button>
        {:else}
          <Button 
            class="w-full bg-primary font-bold shadow-md {(!selectedTeam || !wagerAmount) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'}"
            onclick={placeBet}
            disabled={!selectedTeam || !wagerAmount}
          >
            Confirm Prediction
          </Button>
        {/if}
      </div>
      
      <div class="flex items-start gap-2 mt-2 p-2 bg-secondary/30 rounded border border-border/30 text-xs text-muted-foreground">
        <Info class="w-4 h-4 shrink-0 text-primary" />
        <p>Predictions use your internal USD balance. Winnings are automatically deposited after match verification.</p>
      </div>
    {/if}
  </Card.Content>
</Card.Root>

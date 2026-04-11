<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Badge } from '$lib/components/ui/badge';
  import { ImagePlus, Users, Search, CheckCircle2, UserPlus } from '@lucide/svelte';

  let teamName = $state('');
  let teamTag = $state('');
  let searchQuery = $state('');
  
  let isSubmitting = $state(false);
  let isSuccess = $state(false);
  let formError = $state('');

  // Mock initial invited players
  let invitedPlayers = $state([
    { id: '1', name: 'Dendi', steamId: 'STEAM_0:1:123456', status: 'invited' }
  ]);

  function handleCreateTeam() {
    formError = '';
    if (!teamName || teamName.length < 3) {
      formError = 'Team Name must be at least 3 characters.';
      return;
    }
    if (!teamTag || teamTag.length < 2 || teamTag.length > 5) {
      formError = 'Team Tag must be between 2 and 5 characters.';
      return;
    }

    isSubmitting = true;
    setTimeout(() => {
      isSubmitting = false;
      isSuccess = true;
    }, 1500);
  }

  function mockInvite() {
    if (!searchQuery) return;
    invitedPlayers = [
      ...invitedPlayers,
      { id: Date.now().toString(), name: searchQuery, steamId: 'STEAM_?', status: 'invited' }
    ];
    searchQuery = '';
  }
</script>

<svelte:head>
  <title>Create Team | DotaGrid</title>
</svelte:head>

<div class="container mx-auto p-4 max-w-2xl py-12">
  {#if isSuccess}
    <div class="bg-card border-border/40 p-12 text-center rounded-xl space-y-6 shadow-2xl">
      <div class="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 class="w-12 h-12 text-green-400" />
      </div>
      <h1 class="text-3xl font-extrabold tracking-tight">Team Created!</h1>
      <p class="text-muted-foreground text-lg">
        [{teamTag.toUpperCase()}] {teamName} is now registered on DotaGrid.
      </p>
      <div class="pt-6">
        <Button size="lg" href="/dashboard?tab=team" class="font-bold">Go to Team Dashboard</Button>
      </div>
    </div>
  {:else}
    <div>
      <h1 class="text-3xl font-extrabold tracking-tight mb-2">Create New Team</h1>
      <p class="text-muted-foreground mb-8">Form your squad, invite players, and dominate tournaments.</p>

      <Card.Root class="bg-card border-border/40 shadow-sm">
        <Card.Content class="pt-6 space-y-8">
          
          {#if formError}
            <div class="bg-destructive/20 border border-destructive/50 text-destructive-foreground px-4 py-3 rounded-lg text-sm font-medium">
              {formError}
            </div>
          {/if}

          <!-- Logo Upload Placeholder -->
          <div class="flex flex-col items-center justify-center p-8 border-2 border-dashed border-border/50 rounded-xl bg-secondary/20 hover:bg-secondary/40 hover:border-primary/50 transition-colors cursor-pointer group">
            <div class="w-16 h-16 rounded-full bg-background/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
              <ImagePlus class="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <p class="font-semibold text-foreground">Upload Team Logo</p>
            <p class="text-xs text-muted-foreground mt-1">PNG, JPG or GIF (max. 2MB)</p>
          </div>

          <!-- Basic Info -->
          <div class="space-y-4">
            <div class="space-y-2">
              <Label for="teamName" class="font-semibold">Team Name <span class="text-destructive">*</span></Label>
              <Input id="teamName" bind:value={teamName} placeholder="e.g. Natus Vincere" class="bg-background/80 border-border/50" />
            </div>
            
            <div class="space-y-2">
              <Label for="teamTag" class="font-semibold">Team Tag <span class="text-destructive">*</span></Label>
              <Input id="teamTag" bind:value={teamTag} placeholder="e.g. NAVI" class="bg-background/80 border-border/50 uppercase" maxlength={5} />
              <p class="text-xs text-muted-foreground">This tag will appear before player names in official matches.</p>
            </div>
          </div>

          <hr class="border-border/30" />

          <!-- Invite Players -->
          <div class="space-y-4">
            <h3 class="font-bold flex items-center gap-2"><Users class="w-5 h-5 text-accent"/> Roster / Invites</h3>
            <div class="flex gap-2">
              <Input id="playerSearch" bind:value={searchQuery} placeholder="Search by Username or Steam ID..." class="bg-background/80 border-border/50 flex-1" />
              <Button type="button" variant="secondary" onclick={mockInvite} disabled={!searchQuery}>
                <Search class="w-4 h-4 mr-2" /> Find
              </Button>
            </div>

            <!-- Invited Players List -->
            {#if invitedPlayers.length > 0}
              <div class="space-y-2 mt-4">
                {#each invitedPlayers as player (player.id)}
                  <div class="flex items-center justify-between p-3 rounded-lg border border-border/30 bg-background/50">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground">
                        {player.name.charAt(0).toUpperCase()}
                      </div>
                      <div class="flex flex-col">
                        <span class="text-sm font-semibold">{player.name}</span>
                        <span class="text-[10px] text-muted-foreground font-mono">{player.steamId}</span>
                      </div>
                    </div>
                    <Badge variant="outline" class="bg-primary/10 text-primary border-primary/20 text-[10px]">Invite Sent</Badge>
                  </div>
                {/each}
              </div>
            {/if}
          </div>
          
        </Card.Content>
        <Card.Footer class="border-t border-border/40 pt-6 bg-secondary/10 flex justify-end gap-4 rounded-b-xl">
          <Button variant="ghost" href="/dashboard?tab=team">Cancel</Button>
          <Button size="lg" class="bg-primary text-primary-foreground font-bold hover:bg-primary/90" onclick={handleCreateTeam} disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Team'}
          </Button>
        </Card.Footer>
      </Card.Root>
    </div>
  {/if}
</div>

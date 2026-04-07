// Shared auth state for the DotaGrid prototype.
// Using Svelte 5 $state rune in a .svelte.ts module so any component can import and mutate it.

export const auth = $state({ isLoggedIn: false });

<script setup>
defineProps({
  isDark: {
    type: Boolean,
    required: true
  },
  logoSrc: {
    type: String,
    required: true
  }
});

defineEmits(["toggle-theme"]);
</script>

<template>
  <header class="bg-[#f3f8ff] py-6 transition-colors dark:bg-fylo-intro md:py-12">
    <div class="section-container flex items-center justify-between gap-4">
      <a href="#" aria-label="Fylo home" class="shrink-0">
        <img class="w-20 md:w-40" :src="logoSrc" alt="Fylo" />
      </a>

      <nav class="flex items-center gap-2 font-heading text-xs md:gap-10 md:text-sm" aria-label="Primary navigation">
        <a class="nav-link whitespace-nowrap" href="#features">Features</a>
        <a class="nav-link whitespace-nowrap" href="#team">Team</a>
        <a class="nav-link whitespace-nowrap" href="#signin">Sign in</a>
        <button
          class="flex items-center justify-center text-slate-950 transition hover:text-fylo-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-fylo-cyan dark:text-white dark:hover:text-fylo-cyan"
          type="button"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="$emit('toggle-theme')"
        >
          <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
          </svg>
        </button>
      </nav>
    </div>
  </header>
</template>

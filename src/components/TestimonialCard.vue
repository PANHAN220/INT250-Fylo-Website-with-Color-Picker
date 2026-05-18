<script setup>
defineProps({
  testimonial: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <article class="relative rounded-md bg-white p-7 shadow-panel transition-colors dark:bg-fylo-card">
    <p class="text-sm leading-7 text-slate-600 dark:text-slate-200">
      {{ testimonial.quote }}
    </p>
    <div class="mt-6 flex items-center gap-3">
      <img class="h-8 w-8 rounded-full" :src="testimonial.avatar" :alt="testimonial.name" />
      <div>
        <h3 class="font-heading text-xs font-bold text-slate-950 dark:text-white">
          {{ testimonial.name }}
        </h3>
        <span class="mt-1 block text-[0.65rem] text-slate-500 dark:text-slate-300">
          {{ testimonial.role }}
        </span>
      </div>
    </div>
  </article>
</template>

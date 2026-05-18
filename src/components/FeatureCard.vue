<script setup>
defineProps({
  feature: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <article class="text-center">
    <img class="mx-auto h-20 w-20 object-contain" :src="feature.icon" :alt="feature.alt" />
    <h2 class="mt-7 font-heading text-lg font-bold text-slate-950 dark:text-white">
      {{ feature.title }}
    </h2>
    <p class="mx-auto mt-3 max-w-[25rem] text-sm leading-6 text-slate-600 dark:text-slate-200">
      {{ feature.body }}
    </p>
  </article>
</template>

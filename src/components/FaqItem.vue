<script setup>
import { computed } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  },
  openIndex: {
    type: Number,
    required: true
  }
});

defineEmits(["toggle"]);

const isOpen = computed(() => props.openIndex === props.index);
const panelId = computed(() => `faq-panel-${props.index}`);
const buttonId = computed(() => `faq-button-${props.index}`);
</script>

<template>
  <article class="overflow-hidden rounded-md border border-slate-200 bg-white dark:border-slate-700 dark:bg-fylo-card">
    <h3>
      <button
        class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading font-bold text-slate-950 dark:text-white"
        type="button"
        :id="buttonId"
        :aria-controls="panelId"
        :aria-expanded="isOpen"
        @click="$emit('toggle', index)"
      >
        <span>{{ item.question }}</span>
        <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-fylo-cyan/15 text-xl text-fylo-cyan" aria-hidden="true">
          {{ isOpen ? "-" : "+" }}
        </span>
      </button>
    </h3>
    <div v-show="isOpen" :id="panelId" role="region" :aria-labelledby="buttonId">
      <p class="border-t border-slate-200 px-5 pb-4 pt-1 leading-7 text-slate-600 dark:border-slate-700 dark:text-slate-200">
        {{ item.answer }}
      </p>
    </div>
  </article>
</template>

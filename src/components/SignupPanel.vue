<script setup>
import { ref } from "vue";

const email = ref("");
const message = ref("");
const hasError = ref(false);

function submitEmail() {
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

  if (!isValid) {
    hasError.value = true;
    message.value = "Please enter a valid email address.";
    return;
  }

  hasError.value = false;
  message.value = "Thanks. Your early access request is ready.";
  email.value = "";
}
</script>

<template>
  <section id="signin" class="relative z-10 mx-auto -mb-28 mt-28 w-[min(100%-2rem,860px)] rounded-lg bg-white p-8 text-center shadow-panel transition-colors dark:bg-[#1b2333] md:p-12" aria-labelledby="signup-heading">
    <h2 id="signup-heading" class="font-heading text-2xl font-bold text-slate-950 dark:text-white md:text-3xl">
      Get early access today
    </h2>
    <p class="mx-auto mt-5 max-w-[660px] text-sm leading-6 text-slate-600 dark:text-slate-200">
      It only takes a minute to sign up and our free starter tier is extremely generous. If you
      have any questions, our support team would be happy to help you.
    </p>
    <form class="mt-8 grid gap-4 md:grid-cols-[1fr_auto] md:gap-7" novalidate @submit.prevent="submitEmail">
      <label class="sr-only" for="email">Email address</label>
      <input
        id="email"
        v-model.trim="email"
        class="min-h-[3.25rem] rounded-full bg-white px-8 py-4 text-slate-950 outline outline-2 outline-transparent transition focus:outline-fylo-cyan"
        :class="{ 'outline-red-400': hasError }"
        type="email"
        autocomplete="email"
        placeholder="email@example.com"
        :aria-invalid="hasError"
        aria-describedby="email-message"
      />
      <button class="primary-button w-full md:w-56" type="submit">Get Started For Free</button>
    </form>
    <p
      id="email-message"
      class="mt-3 min-h-5 text-sm font-bold"
      :class="hasError ? 'text-red-400' : 'text-fylo-cyan'"
      aria-live="polite"
    >
      {{ message }}
    </p>
  </section>
</template>

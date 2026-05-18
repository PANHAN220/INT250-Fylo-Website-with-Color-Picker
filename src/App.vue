<script setup>
import { computed, onMounted, ref, watch } from "vue";
import HeaderNav from "./components/HeaderNav.vue";
import HeroSection from "./components/HeroSection.vue";
import FeatureCard from "./components/FeatureCard.vue";
import ProductiveSection from "./components/ProductiveSection.vue";
import TestimonialCard from "./components/TestimonialCard.vue";
import FaqItem from "./components/FaqItem.vue";
import SignupPanel from "./components/SignupPanel.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { companyLinks, faqs, features, supportLinks, testimonials } from "./data/siteData";

const isDark = ref(true);
const openFaq = ref(0);

const logoSrc = computed(() =>
  isDark.value ? "/assets/logo-dark-mode.svg" : "/assets/logo-light-mode.svg"
);

// Watch for changes in isDark to update the document root
watch(isDark, (val) => {
  if (val) {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
  } else {
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
  }
}, { immediate: true });

onMounted(() => {
  const savedTheme = localStorage.getItem("fylo-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    isDark.value = savedTheme === "dark";
  } else {
    isDark.value = !window.matchMedia("(prefers-color-scheme: light)").matches;
  }
});

function toggleTheme() {
  isDark.value = !isDark.value;
  localStorage.setItem("fylo-theme", isDark.value ? "dark" : "light");
}

function toggleFaq(index) {
  openFaq.value = openFaq.value === index ? -1 : index;
}
</script>

<template>
  <div class="min-h-screen overflow-x-hidden bg-fylo-light font-body text-slate-950 transition-colors dark:bg-fylo-main dark:text-white">
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <HeaderNav :is-dark="isDark" :logo-src="logoSrc" @toggle-theme="toggleTheme" />

    <main id="main-content">
      <HeroSection />

      <section id="features" class="section-container mt-20 grid gap-20 md:mt-32 md:grid-cols-2 md:gap-x-32" aria-label="Fylo features">
        <FeatureCard v-for="feature in features" :key="feature.title" :feature="feature" />
      </section>
      <ProductiveSection />

      <section id="team" class="section-container relative mt-28 grid gap-7 md:mt-40 md:grid-cols-3 md:gap-10" aria-label="Customer testimonials">
        <img class="absolute -top-9 left-2 w-10 md:-left-2 md:w-16" src="/assets/bg-quotes.png" alt="" aria-hidden="true" />
        <TestimonialCard
          v-for="testimonial in testimonials"
          :key="testimonial.name"
          :testimonial="testimonial"
        />
      </section>

      <section id="faq" class="section-container grid gap-9 pt-28 md:grid-cols-[0.72fr_1fr] md:gap-20 md:pt-36" aria-labelledby="faq-heading">
        <div>
          <p class="font-heading text-sm font-bold uppercase text-fylo-cyan">Questions</p>
          <h2 id="faq-heading" class="mt-3 font-heading text-2xl font-bold leading-tight md:text-[2.55rem]">
            Everything you need to know
          </h2>
        </div>
        <div class="grid gap-4">
          <FaqItem
            v-for="(item, index) in faqs"
            :key="item.question"
            :item="item"
            :index="index"
            :open-index="openFaq"
            @toggle="toggleFaq"
          />
        </div>
      </section>

      <SignupPanel />
    </main>

    <SiteFooter :logo-src="logoSrc" :company-links="companyLinks" :support-links="supportLinks" />
  </div>
</template>

<script setup>
defineProps({
  logoSrc: {
    type: String,
    required: true
  },
  companyLinks: {
    type: Array,
    required: true
  },
  supportLinks: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <footer class="bg-slate-100 pt-56 pb-20 text-slate-700 transition-colors dark:bg-fylo-footer dark:text-white">
    <div class="section-container">
      <img class="w-40" :src="logoSrc" alt="Fylo" />

      <div class="mt-9 grid gap-9 md:grid-cols-[1.55fr_0.8fr_0.45fr_0.45fr_0.55fr]">
        <div class="footer-contact">
          <img src="/assets/icon-location.svg" alt="" aria-hidden="true" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </p>
        </div>

        <div class="grid gap-4 self-start">
          <a class="footer-contact" href="tel:+15431234567">
            <img src="/assets/icon-phone.svg" alt="" aria-hidden="true" />
            +1-543-123-4567
          </a>
          <a class="footer-contact" href="mailto:example@fylo.com">
            <img src="/assets/icon-email.svg" alt="" aria-hidden="true" />
            example@fylo.com
          </a>
        </div>

        <nav class="footer-links" aria-label="Company">
          <a v-for="link in companyLinks" :key="link" href="#">{{ link }}</a>
        </nav>

        <nav class="footer-links" aria-label="Support">
          <a v-for="link in supportLinks" :key="link" href="#">{{ link }}</a>
        </nav>

        <nav class="flex justify-center gap-3 md:justify-start" aria-label="Social links">
          <a class="social-link" href="#" aria-label="Facebook">
            <img src="/assets/facebook.svg" alt="" aria-hidden="true" />
          </a>
          <a class="social-link" href="#" aria-label="Twitter">
            <img src="/assets/twitter.svg" alt="" aria-hidden="true" />
          </a>
          <a class="social-link" href="#" aria-label="Instagram">
            <img src="/assets/instagram.svg" alt="" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </div>
  </footer>
</template>

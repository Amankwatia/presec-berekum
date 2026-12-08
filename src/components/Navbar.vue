<template>
  <!-- Outer shell: fixed so hero/content can bleed to the very top -->
  <div class="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-4 md:px-6">
    <nav class="mx-auto max-w-screen-xl overflow-hidden rounded-xl border-t-2 border-muted-red bg-white/80 shadow-md ring-1 ring-navy/10 backdrop-blur-md">

    <div class="flex h-[3.5rem] items-center justify-between px-5 md:px-6">
      <!-- Brand -->
      <router-link
        to="/"
        class="group flex shrink-0 items-center gap-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-muted-red/50"
      >
        <img
          :src="logo"
          alt="PRESEC Berekum crest"
          class="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <div class="leading-none">
          <p class="text-[0.9375rem] font-bold tracking-tight text-navy">PRESEC Berekum</p>
          <p class="mt-[3px] text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted-red/70">
            Development Through Determination
          </p>
        </div>
      </router-link>

      <!-- Desktop nav — active link gets a red bottom-border tab -->
      <div class="hidden h-full items-stretch md:flex" role="navigation" aria-label="Main navigation">
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="flex items-center border-b-2 border-transparent px-3.5 text-[0.8125rem] font-medium text-navy/55 transition-colors duration-150 hover:border-navy/20 hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-muted-red/50"
          :class="{ '!border-muted-red !font-semibold !text-navy': isActive(link.path) }"
        >
          {{ link.name }}
        </router-link>
      </div>

      <!-- Mobile menu toggle -->
      <button
        @click="toggleMobileMenu"
        :aria-expanded="mobileMenuOpen"
        aria-controls="mobile-navigation"
        aria-label="Toggle navigation menu"
        class="flex h-9 w-9 items-center justify-center rounded text-navy/65 transition-colors hover:bg-navy/5 hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-muted-red/50 md:hidden"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile nav -->
    <transition name="slide">
      <div v-if="mobileMenuOpen" id="mobile-navigation" class="border-t border-navy/10 bg-white/90 md:hidden">
        <div class="px-4 pb-3 pt-2">
          <router-link
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            @click="closeMobileMenu"
            class="flex w-full items-center rounded-md px-4 py-2.5 text-sm font-medium text-navy/60 transition-colors hover:bg-navy/[0.04] hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-muted-red/50"
            :class="{ '!bg-navy/[0.05] !font-semibold !text-navy': isActive(link.path) }"
          >
            {{ link.name }}
          </router-link>
        </div>
      </div>
    </transition>

    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import logo from '@/assets/presec-logo.svg'

const mobileMenuOpen = ref(false)
const route = useRoute()

// A section stays highlighted on its sub-pages too (e.g. News on /news/<story>)
const isActive = (path) =>
  path === '/' ? route.path === '/' : route.path === path || route.path.startsWith(path + '/')

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Academics', path: '/academics' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News', path: '/news' },
  { name: 'Alumni', path: '/alumni' },
  { name: 'Contact', path: '/contact' }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

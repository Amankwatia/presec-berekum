<template>
  <section
    class="relative h-screen flex items-center justify-center overflow-hidden bg-navy"
  >
    <!-- Slide Background -->
    <transition name="hero-bg">
      <div :key="activeSlide.id" class="absolute inset-0 bg-navy overflow-hidden">
        <img
          :src="activeSlide.image"
          :alt="activeSlide.alt"
          :style="{ objectPosition: activeSlide.focus || 'center' }"
          class="hero-photo w-full h-full object-cover"
          decoding="async"
          :fetchpriority="activeSlide === slides[0] ? 'high' : 'auto'"
        />
        <!-- Keep the photo bright: darken only the top (navbar), the centre behind the text, and the bottom (dots) -->
        <div class="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/55"></div>
        <div class="absolute inset-0 hero-vignette"></div>
      </div>
    </transition>

    <!-- Navigation Arrows -->
    <button
      type="button"
      class="absolute left-4 md:left-10 bottom-14 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 backdrop-blur-sm transition"
      @click="prevSlide"
      aria-label="Previous slide"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    <button
      type="button"
      class="absolute right-4 md:right-10 bottom-14 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 backdrop-blur-sm transition"
      @click="nextSlide"
      aria-label="Next slide"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <!-- Hero Content -->
    <div class="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
      <transition name="hero-fade" mode="out-in">
        <div :key="activeSlide.id" class="space-y-6 hero-text">
          <div v-if="activeSlide.badge" class="inline-flex items-center gap-2 bg-black/30 border border-white/25 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase">
            <span class="h-2 w-2 rounded-full bg-muted-red"></span>
            {{ activeSlide.badge }}
          </div>
          <h1 class="text-4xl md:text-7xl font-bold leading-tight">
            {{ activeSlide.title }}
          </h1>
          <p v-if="activeSlide.subtitle" class="text-lg md:text-2xl italic text-gray-200">
            "{{ activeSlide.subtitle }}"
          </p>
          <p class="text-base md:text-xl text-gray-200 max-w-2xl mx-auto">
            {{ activeSlide.description }}
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <router-link
              v-if="activeSlide.primaryCta"
              :to="activeSlide.primaryCta.to"
              class="btn-primary px-8"
            >
              {{ activeSlide.primaryCta.label }}
            </router-link>
            <router-link
              v-if="activeSlide.secondaryCta"
              :to="activeSlide.secondaryCta.to"
              class="btn-secondary px-8"
            >
              {{ activeSlide.secondaryCta.label }}
            </router-link>
          </div>
        </div>
      </transition>

    </div>

    <!-- Slide Indicators -->
    <div class="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
      <button
        v-for="(slide, index) in slides"
        :key="slide.id"
        type="button"
        class="w-3 h-3 rounded-full transition"
        :class="currentSlide === index ? 'bg-white' : 'bg-white/40 hover:bg-white/70'"
        @click="goToSlide(index)"
        :aria-label="`Go to slide ${index + 1}`"
      ></button>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 animate-bounce">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

import heroCampus from '@/assets/hero/students-admin-block.jpg'
import heroSafeSchool from '@/assets/hero/staff-stop-harassment.jpg'
import heroExchange from '@/assets/hero/usa-exchange-ict-lab.jpg'
import heroHeadmistress from '@/assets/hero/headmistress-office.jpg'

const props = defineProps({
  motto: {
    type: String,
    default: 'Development Through Determination'
  },
  tagline: {
    type: String,
    default: 'Shaping minds for a brighter tomorrow'
  }
})

// Slides show in this order; the first one is what visitors see when the page opens.
const slides = [
  {
    id: 4,
    title: 'Leading with Purpose',
    subtitle: 'Mrs. Rebecca Appiah-Mensah, Headmistress',
    description: 'Dedicated leadership that keeps PRESEC, Berekum focused on discipline, academic excellence, and the all-round development of every student.',
    image: heroHeadmistress,
    alt: 'Mrs. Rebecca Appiah-Mensah, Headmistress of PRESEC Berekum, working at her desk in her office',
    // Keep the Headmistress in view on narrow screens (she sits left of centre)
    focus: '36% center',
    badge: 'Leadership',
    primaryCta: { label: 'Meet Our Leadership', to: '/about' },
    secondaryCta: { label: 'Apply Now', to: '/admissions' }
  },
  {
    id: 1,
    title: 'PRESEC, Berekum',
    subtitle: props.motto,
    description: props.tagline,
    image: heroCampus,
    alt: 'PRESEC Berekum students in uniform in front of the Administration Block',
    badge: 'Academic Excellence',
    primaryCta: { label: 'Discover Our Story', to: '/about' },
    secondaryCta: { label: 'Apply Now', to: '/admissions' }
  },
  {
    id: 2,
    title: 'A Safe Place to Learn',
    subtitle: 'Respect, dignity, and care for every student',
    description: 'Our staff stand together against sexual harassment, working to keep PRESEC a safe and supportive environment where every student can thrive.',
    image: heroSafeSchool,
    alt: 'PRESEC Berekum staff in orange "Stop Sexual Harassment" T-shirts standing together under a tree',
    badge: 'Student Welfare',
    primaryCta: { label: 'Meet Our Staff', to: '/about' },
    secondaryCta: { label: 'Contact Us', to: '/contact' }
  },
  {
    id: 3,
    title: 'Learning Without Borders',
    subtitle: 'A two-week exchange with educators from the USA',
    description: 'A visiting team from the United States spent two weeks at PRESEC, sharing ideas with our students and teachers and building friendships across continents.',
    image: heroExchange,
    alt: 'PRESEC Berekum students in blue uniforms with visiting teachers from the USA in the ICT laboratory',
    badge: 'International Exchange',
    primaryCta: { label: 'Read Our News', to: '/news' },
    secondaryCta: { label: 'View Gallery', to: '/gallery' }
  }
]

const currentSlide = ref(0)
const intervalId = ref(null)
const slideCount = slides.length

const activeSlide = computed(() => slides[currentSlide.value])

const goToSlide = (index) => {
  currentSlide.value = (index + slideCount) % slideCount
  restartAutoSlide()
}

const nextSlide = () => {
  goToSlide(currentSlide.value + 1)
}

const prevSlide = () => {
  goToSlide(currentSlide.value - 1)
}

const stopAutoSlide = () => {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
}

const startAutoSlide = () => {
  if (!intervalId.value) {
    // 6s per slide: long enough to read the text and take in the photo
    intervalId.value = window.setInterval(nextSlide, 6000)
  }
}

const restartAutoSlide = () => {
  stopAutoSlide()
  startAutoSlide()
}

onMounted(() => {
  // Preload slide imagery to avoid flicker when transitioning
  slides.forEach((slide) => {
    const img = new Image()
    img.src = slide.image
  })
  startAutoSlide()
})

onBeforeUnmount(() => {
  stopAutoSlide()
})
</script>

<style scoped>
/* Text: quick swap so it is readable almost the whole time a slide shows */
.hero-fade-enter-active,
.hero-fade-leave-active {
  transition: opacity 0.35s ease;
}

.hero-fade-enter-from,
.hero-fade-leave-to {
  opacity: 0;
}

/* Background photos: crossfade the new slide over the old one, no blank gap */
.hero-bg-enter-active {
  transition: opacity 1s ease;
  z-index: 1;
}

.hero-bg-leave-active {
  transition: opacity 1s ease 0.2s;
}

.hero-bg-enter-from {
  opacity: 0;
}

/* Photos: a little extra colour and contrast so they pop, plus a slow, subtle zoom */
.hero-photo {
  filter: saturate(1.12) contrast(1.06) brightness(1.03);
  transform-origin: center;
  animation: hero-zoom 7s ease-out forwards;
}

@keyframes hero-zoom {
  from {
    transform: scale(1.04);
  }
  to {
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-photo {
    animation: none;
  }
}

/* Soft darkening behind the centred text only, edges stay bright */
.hero-vignette {
  background: radial-gradient(ellipse 60% 55% at center, rgba(0, 0, 0, 0.35), transparent 75%);
}

/* Shadow keeps white text readable on bright photos */
.hero-text h1 {
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.55), 0 2px 6px rgba(0, 0, 0, 0.45);
}

.hero-text p {
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0) translateX(-50%);
  }
  50% {
    transform: translateY(-10px) translateX(-50%);
  }
}

.animate-bounce {
  animation: bounce 2s infinite;
}
</style>

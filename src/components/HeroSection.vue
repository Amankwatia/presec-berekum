<template>
  <section
    class="relative h-screen flex items-center justify-center overflow-hidden bg-navy"
    @mouseenter="stopAutoSlide"
    @mouseleave="startAutoSlide"
  >
    <!-- Slide Background -->
    <transition name="hero-bg">
      <div :key="activeSlide.id" class="absolute inset-0 bg-navy">
        <img :src="activeSlide.image" :alt="activeSlide.alt" class="w-full h-full object-cover object-center" />
        <div class="absolute inset-0 bg-gradient-to-br from-navy/60 via-navy/35 to-black/25"></div>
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
        <div :key="activeSlide.id" class="space-y-6">
          <div v-if="activeSlide.badge" class="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm tracking-wide uppercase">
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

import heroCampus from '@/assets/hero/gathering.jpg'
import heroStem from '@/assets/hero/aboy2.jpg'
import heroLife from '@/assets/hero/setho4.jpg'
import heroAlumni from '@/assets/hero/gath3.jpg'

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

const slides = [
  {
    id: 1,
    title: 'PRESEC, Berekum',
    subtitle: props.motto,
    description: props.tagline,
    image: heroCampus,
    alt: 'Abstract illustration inspired by PRESEC Berekum campus',
    badge: 'Academic Excellence',
    primaryCta: { label: 'Discover Our Story', to: '/about' },
    secondaryCta: { label: 'Apply Now', to: '/admissions' }
  },
  {
    id: 2,
    title: 'Inspiring STEM Innovation',
    subtitle: 'Hands-on learning for tomorrow\'s leaders',
    description: 'World-class laboratories, robotics clubs, and mentorship programs empower students to explore science and technology with curiosity and confidence.',
    image: heroStem,
    alt: 'Abstract illustration inspired by STEM innovation at PRESEC',
    badge: 'STEM Leadership',
    primaryCta: { label: 'Explore Academics', to: '/academics' },
    secondaryCta: { label: 'View Facilities', to: '/gallery' }
  },
  {
    id: 3,
    title: 'Holistic Student Development',
    subtitle: 'Discipline, integrity, and service',
    description: 'Our vibrant co-curricular activities—from debate and sports to music and community outreach—build character and lifelong friendships.',
    image: heroLife,
    alt: 'Abstract illustration representing holistic student life',
    badge: 'Beyond the Classroom',
    primaryCta: { label: 'See Student Life', to: '/news' },
    secondaryCta: { label: 'Join a Club', to: '/contact' }
  },
  {
    id: 4,
    title: 'Global Alumni Network',
    subtitle: 'Leaders grounded in faith and excellence',
    description: 'Our accomplished alumni mentor current students and create opportunities across Ghana and the global community.',
    image: heroAlumni,
    alt: 'Abstract illustration celebrating the PRESEC alumni network',
    badge: 'Legacy of Impact',
    primaryCta: { label: 'Meet Our Alumni', to: '/about' },
    secondaryCta: { label: 'Support PRESEC', to: '/contact' }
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
    intervalId.value = window.setInterval(nextSlide, 4000)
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

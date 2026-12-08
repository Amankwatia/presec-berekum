<template>
  <div class="news-story">
    <!-- Story not found -->
    <section v-if="!story" class="bg-navy text-white pb-24 pt-32 text-center">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-4">Story not found</h1>
        <p class="text-gray-300 mb-8">This news story may have been moved or removed.</p>
        <router-link to="/news" class="btn-primary">Back to News &amp; Events</router-link>
      </div>
    </section>

    <template v-else>
      <!-- Header -->
      <section class="bg-navy text-white pb-20 pt-32">
        <div class="container mx-auto px-4 max-w-3xl">
          <router-link to="/news" class="inline-flex items-center text-sm text-gray-300 hover:text-white mb-6">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            All news &amp; events
          </router-link>
          <div class="flex flex-wrap items-center gap-3 mb-4 text-sm">
            <span class="bg-muted-red text-white px-3 py-1 rounded-full font-semibold">{{ story.category }}</span>
            <time :datetime="story.date" class="text-gray-300">{{ formatDate(story.date) }}</time>
          </div>
          <h1 class="text-3xl md:text-5xl font-bold leading-tight">{{ story.title }}</h1>
        </div>
      </section>

      <!-- Body -->
      <section class="py-12 bg-white">
        <div class="container mx-auto px-4 max-w-3xl">
          <img
            v-if="story.image"
            :src="story.image"
            :alt="story.title"
            class="w-full rounded-xl shadow-lg mb-8 -mt-24 relative"
          />
          <div class="space-y-5 text-lg text-gray-700 leading-relaxed">
            <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
          </div>

          <!-- Share -->
          <div class="mt-10 pt-6 border-t border-gray-200 flex flex-wrap items-center gap-3">
            <span class="text-sm font-semibold text-navy mr-1">Share:</span>
            <a
              :href="`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm px-3 py-1.5 rounded-full ring-1 ring-navy/15 hover:bg-navy hover:text-white transition"
            >Facebook</a>
            <a
              :href="`https://x.com/intent/post?url=${encodedUrl}&text=${encodeURIComponent(story.title)}`"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm px-3 py-1.5 rounded-full ring-1 ring-navy/15 hover:bg-navy hover:text-white transition"
            >X</a>
            <a
              :href="`https://wa.me/?text=${encodeURIComponent(story.title + ' ' + pageUrl)}`"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm px-3 py-1.5 rounded-full ring-1 ring-navy/15 hover:bg-navy hover:text-white transition"
            >WhatsApp</a>
            <button
              type="button"
              class="text-sm px-3 py-1.5 rounded-full ring-1 ring-navy/15 hover:bg-navy hover:text-white transition"
              @click="copyLink"
            >{{ copied ? 'Link copied' : 'Copy link' }}</button>
          </div>
        </div>
      </section>

      <!-- More news -->
      <section v-if="moreNews.length" class="py-16 bg-gray-50">
        <div class="container mx-auto px-4 max-w-6xl">
          <h2 class="text-2xl font-bold text-navy mb-8">More news</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <NewsCard v-for="item in moreNews" :key="item.slug" :item="item" />
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { computed, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import NewsCard from '@/components/NewsCard.vue'
import { findStory, sortedNews, formatDate } from '@/data/news'

const route = useRoute()

const story = computed(() => findStory(route.params.slug))
const paragraphs = computed(() => story.value?.body ?? [story.value?.summary])
const moreNews = computed(() => sortedNews().filter((item) => item.slug !== route.params.slug).slice(0, 3))

const pageUrl = computed(() => window.location.href)
const encodedUrl = computed(() => encodeURIComponent(pageUrl.value))

watchEffect(() => {
  document.title = story.value
    ? `${story.value.title} - PRESEC, Berekum`
    : 'Story not found - PRESEC, Berekum'
  const meta = document.querySelector('meta[name="description"]')
  if (meta && story.value) meta.setAttribute('content', story.value.summary)
})

const copied = ref(false)
async function copyLink() {
  try {
    await navigator.clipboard.writeText(pageUrl.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.prompt('Copy this link:', pageUrl.value)
  }
}
</script>

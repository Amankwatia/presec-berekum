<template>
  <article
    class="group flex flex-col bg-white rounded-xl overflow-hidden shadow-md ring-1 ring-navy/5 hover:shadow-xl hover:-translate-y-1 transition duration-300"
  >
    <router-link :to="`/news/${item.slug}`" class="flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-muted-red" :class="featured ? 'sm:flex-row' : ''">
      <!-- Image (or branded placeholder until a photo is added) -->
      <div class="relative h-44 overflow-hidden bg-gradient-to-br from-navy to-blue-900 flex-shrink-0" :class="featured ? 'sm:h-auto sm:w-2/5 sm:min-h-[15rem]' : ''">
        <img
          v-if="item.image"
          :src="item.image"
          :alt="item.title"
          loading="lazy"
          decoding="async"
          class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div v-else class="absolute inset-0 flex items-center justify-center">
          <img :src="logo" alt="" class="h-20 w-20 opacity-25" aria-hidden="true" />
        </div>
        <span class="absolute top-3 left-3 bg-muted-red text-white px-3 py-1 rounded-full text-xs font-semibold">
          {{ item.category }}
        </span>
      </div>

      <div class="flex flex-col flex-1" :class="featured ? 'p-5 sm:p-7 sm:justify-center' : 'p-5'">
        <time :datetime="item.date" class="text-sm text-gray-500 mb-2">{{ formatDate(item.date) }}</time>
        <h3 class="font-bold text-navy mb-2 group-hover:text-muted-red transition-colors" :class="featured ? 'text-xl sm:text-2xl' : 'text-lg'">
          {{ item.title }}
        </h3>
        <p class="text-gray-600 text-sm line-clamp-3 mb-4">{{ item.summary }}</p>
        <span class="mt-auto text-muted-red font-semibold text-sm inline-flex items-center">
          Read more
          <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </router-link>
  </article>
</template>

<script setup>
import { formatDate } from '@/data/news'
import logo from '@/assets/presec-logo.svg'

defineProps({
  item: { type: Object, required: true },
  // Wide layout with the image beside the text (used for the top story)
  featured: { type: Boolean, default: false }
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

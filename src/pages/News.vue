<template>
  <div class="news">
    <!-- Page Header -->
    <section class="bg-navy text-white pb-28 pt-32">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-5xl font-bold mb-4">News & Events</h1>
        <p class="text-xl text-gray-300">Stay Updated with PRESEC, Berekum</p>
      </div>
    </section>

    <!-- News Grid -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <NewsCard
            v-for="(item, index) in news"
            :key="item.slug"
            :item="item"
            data-aos="fade-up"
            :data-aos-delay="(index % 3) * 100"
          />
        </div>
      </div>
    </section>

    <!-- Upcoming Events -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-navy text-center mb-12" data-aos="fade-up">Upcoming Events</h2>
        <div v-if="!events.length" class="max-w-2xl mx-auto text-center bg-white rounded-lg shadow p-8 text-gray-600" data-aos="fade-up">
          No upcoming events right now. Please check back soon, or
          <router-link to="/contact" class="text-muted-red font-semibold hover:underline">contact us</router-link>
          for term dates.
        </div>
        <div v-else class="max-w-4xl mx-auto space-y-6">
          <div
            v-for="(event, index) in events"
            :key="event.title + event.date"
            class="bg-white rounded-lg shadow-lg p-6 flex flex-col md:flex-row items-start md:items-center hover:shadow-xl transition-shadow duration-300"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <!-- Date Box -->
            <div class="flex-shrink-0 bg-muted-red text-white rounded-lg p-4 text-center mb-4 md:mb-0 md:mr-6">
              <div class="text-3xl font-bold">{{ dayOf(event.date) }}</div>
              <div class="text-sm">{{ monthOf(event.date) }}</div>
            </div>

            <!-- Event Details -->
            <div class="flex-1">
              <h3 class="text-xl font-bold text-navy mb-2">{{ event.title }}</h3>
              <p class="text-gray-700 mb-2">{{ event.description }}</p>
              <div class="flex items-center text-gray-500 text-sm">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                </svg>
                {{ event.time }}
                <svg class="w-4 h-4 ml-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
                </svg>
                {{ event.location }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Subscription -->
    <section class="py-16 bg-navy text-white">
      <div class="container mx-auto px-4">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-4xl font-bold mb-4" data-aos="fade-up">Stay in the Loop</h2>
          <p class="text-lg mb-8 text-gray-300" data-aos="fade-up">
            Subscribe to our newsletter to receive the latest news and updates from PRESEC, Berekum.
          </p>
          <form class="flex flex-col sm:flex-row gap-4" data-aos="fade-up">
            <input
              type="email"
              placeholder="Enter your email address"
              class="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-muted-red"
            />
            <button
              type="submit"
              class="btn-primary"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import NewsCard from '@/components/NewsCard.vue'
import { sortedNews, upcomingEvents, dayOf, monthOf } from '@/data/news'

const news = sortedNews()
const events = upcomingEvents()
</script>

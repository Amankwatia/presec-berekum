<template>
  <div class="home">
    <!-- Hero Section -->
    <HeroSection />

    <!-- About Summary Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-4xl font-bold text-navy mb-6">Welcome to PRESEC, Berekum</h2>
          <p class="text-lg text-gray-700 leading-relaxed mb-8">
            PRESEC, Berekum, stands as a beacon of academic excellence and discipline in Ghana's educational landscape. 
            Guided by the principles of <span class="font-semibold italic">Development Through Determination</span>, 
            the school nurtures students to become responsible leaders and innovators in society. 
            We are committed to providing quality education that shapes character and builds futures.
          </p>
          <router-link 
            to="/about"
            class="btn-primary"
          >
            Discover Our Story
          </router-link>
        </div>
      </div>
    </section>

    <!-- Facilities Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-navy text-center mb-12">Our Facilities</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(facility, index) in facilities" 
            :key="index"
            class="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            data-aos="zoom-in"
            :data-aos-delay="index * 100"
          >
            <div class="h-48 bg-gradient-to-br from-navy to-blue-900 flex items-center justify-center overflow-hidden">
              <img v-if="facility.photo" :src="facility.photo" :alt="facility.name" loading="lazy" decoding="async" class="w-full h-full object-cover" />
              <svg v-else class="w-20 h-20 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                <path :d="facility.icon" :fill-rule="facility.fillRule || 'nonzero'"/>
              </svg>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-navy mb-2">{{ facility.name }}</h3>
              <p class="text-gray-600">{{ facility.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Programmes Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto text-center mb-12">
          <h2 class="text-4xl font-bold text-navy">Learning Areas</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <article
            v-for="programme in programmes"
            :key="programme.name"
            class="rounded-2xl border border-navy/10 bg-white p-6 md:p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            data-aos="fade-up"
            :data-aos-delay="programme.delay"
          >
            <div class="flex items-center gap-4 mb-6">
              <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted-red/10 text-2xl">
                {{ programme.icon }}
              </div>
              <div>
                <p class="text-xs uppercase tracking-widest text-navy/60">Programme</p>
                <h3 class="text-xl font-semibold text-navy">{{ programme.name }}</h3>
              </div>
            </div>
            <p class="text-sm text-gray-600 leading-relaxed mb-6">
              {{ programme.summary }}
            </p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="focus in programme.focus"
                :key="focus"
                class="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-navy/5 px-3 py-1 text-xs font-semibold text-navy/80"
              >
                <span class="inline-flex h-1.5 w-1.5 rounded-full bg-muted-red"></span>
                {{ focus }}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Featured Gallery Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="max-w-5xl mx-auto text-center mb-12">
          <span class="inline-block uppercase tracking-widest text-sm text-muted-red font-semibold mb-3">
            Campus Life
          </span>
          <h2 class="text-4xl font-bold text-navy mb-4">Highlights from Our Gallery</h2>
          <p class="text-gray-600">
            A glimpse into the vibrant academic, cultural, and co-curricular life that defines the PRESEC experience.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(item, index) in featuredGallery"
            :key="item.title"
            class="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="aspect-w-4 aspect-h-3">
              <img :src="item.image" :alt="item.title" loading="lazy" decoding="async" class="object-cover w-full h-full group-hover:scale-105 transition duration-500" />
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6 text-left text-white">
              <span class="inline-flex items-center gap-2 text-xs uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full mb-3">
                <span class="h-1 w-1 rounded-full bg-muted-red"></span>
                {{ item.category }}
              </span>
              <h3 class="text-xl font-semibold mb-2">{{ item.title }}</h3>
              <p class="text-sm text-gray-200">{{ item.description }}</p>
            </div>
          </div>
        </div>

        <div class="text-center mt-10">
          <router-link
            to="/gallery"
            class="inline-flex items-center gap-2 text-navy font-semibold hover:text-muted-red transition"
          >
            View Full Gallery
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- News & Events (from src/data/news.js) -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-12">
            <span class="inline-block uppercase tracking-widest text-sm text-muted-red font-semibold mb-3">Stay Updated</span>
            <h2 class="text-4xl font-bold text-navy">News &amp; Events</h2>
          </div>

          <!-- 3 cards: the 2 newest stories + upcoming events -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <NewsCard
              v-for="(item, index) in latest"
              :key="item.slug"
              :item="item"
              data-aos="fade-up"
              :data-aos-delay="index * 100"
            />

            <aside
              class="md:col-span-2 lg:col-span-1 flex flex-col bg-gray-50 rounded-xl ring-1 ring-navy/5 p-5"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <h3 class="text-lg font-bold text-navy mb-4">Upcoming Events</h3>
              <ul v-if="events.length" class="divide-y divide-navy/10">
                <li v-for="event in events" :key="event.title + event.date" class="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <time
                    :datetime="event.date"
                    class="flex-shrink-0 w-14 h-14 rounded-lg bg-navy text-white flex flex-col items-center justify-center leading-none"
                  >
                    <span class="text-xl font-bold">{{ dayOf(event.date) }}</span>
                    <span class="text-[0.65rem] font-semibold tracking-wider mt-1">{{ monthOf(event.date) }}</span>
                  </time>
                  <div class="min-w-0">
                    <p class="font-semibold text-navy">{{ event.title }}</p>
                    <p class="text-sm text-gray-600">{{ event.time }} · {{ event.location }}</p>
                  </div>
                </li>
              </ul>
              <div v-else class="flex-1 flex flex-col items-center justify-center text-center py-6">
                <svg class="w-10 h-10 text-navy/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p class="text-gray-600 text-sm">No upcoming events right now.<br />Check back soon.</p>
              </div>
            </aside>
          </div>

          <div class="text-center mt-10">
            <router-link to="/news" class="btn-secondary">View all news &amp; events</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-16 bg-navy text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-4xl font-bold mb-6">Ready to Join PRESEC, Berekum?</h2>
        <p class="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
          Take the first step towards academic excellence and personal growth. 
          Our admissions team is ready to guide you through the process.
        </p>
        <router-link 
          to="/admissions"
          class="btn-primary px-10 py-4 text-lg"
        >
          Apply Today
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import HeroSection from '../components/HeroSection.vue'
import NewsCard from '../components/NewsCard.vue'
import { latestNews, findStory, upcomingEvents, dayOf, monthOf } from '@/data/news'

import galleryAcademics from '@/assets/gallery/students-tablets-classroom.jpg'
import galleryCulture from '@/assets/gallery/cultural-day-costumes.jpg'
import galleryAwards from '@/assets/gallery/classroom-block-e.jpg'
import galleryStudents from '@/assets/gallery/house-sports-exercise.jpg'
import scienceLabPhoto from '@/assets/facilities/science-lab.jpg'
import dormitoriesPhoto from '@/assets/facilities/dormitories.jpg'
import classroomsPhoto from '@/assets/facilities/classrooms.jpg'
import ictLabPhoto from '@/assets/facilities/ict-lab.jpg'

const facilities = [
  {
    name: 'Modern Classrooms',
    photo: classroomsPhoto,
    description: 'Well-equipped learning spaces designed for interactive and engaging education.',
    icon: 'M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z'
  },
  {
    name: 'Science Laboratories',
    photo: scienceLabPhoto,
    description: 'State-of-the-art labs for chemistry, physics, and biology experiments.',
    icon: 'M9 2a1 1 0 000 2h2a1 1 0 100-2H9z M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5z'
  },
  {
    name: 'Dormitories',
    photo: dormitoriesPhoto,
    description: 'Comfortable and secure boarding facilities for residential students.',
    icon: 'M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z'
  },
  {
    name: 'ICT Laboratory',
    photo: ictLabPhoto,
    description: 'A modern computer lab with rows of workstations for ICT lessons and digital skills.',
    icon: 'M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z',
    fillRule: 'evenodd'
  }
]

const programmes = [
  {
    name: 'General Science',
    summary: 'Integrated physics, chemistry, biology, and computing reinforced through sustained laboratory practice and inquiry-based learning.',
    focus: ['Research mentorship', 'STEM competition prep'],
    icon: '🔬',
    delay: 0
  },
  {
    name: 'Business Studies',
    summary: 'Accounting, economics, and business analytics delivered with real-world case studies and entrepreneurial simulations.',
    focus: ['Financial literacy labs', 'Enterprise incubation'],
    icon: '💼',
    delay: 100
  },
  {
    name: 'General Arts',
    summary: 'Humanities pathway covering languages, literature, civics, and the social sciences with an emphasis on global perspectives.',
    focus: ['Critical inquiry studios', 'Leadership communication'],
    icon: '📚',
    delay: 200
  },
  {
    name: 'Visual Arts',
    summary: 'Design studio curriculum spanning graphic communication, textiles, sculpture, and digital creativity.',
    focus: ['Portfolio development', 'Creative industry exposure'],
    icon: '🎨',
    delay: 300
  },
  {
    name: 'Home Economics',
    summary: 'Applied nutrition, textiles, and resource management underpinned by hospitality practice and entrepreneurship.',
    focus: ['Hospitality lab practice', 'Community wellness projects'],
    icon: '🍽️',
    delay: 400
  },
  {
    name: 'Agricultural Science',
    summary: 'Modern crop and animal science blended with agribusiness management and environmental stewardship.',
    focus: ['Field experimentation', 'Agri-innovation labs'],
    icon: '🌱',
    delay: 500
  }
]

const featuredGallery = [
  {
    title: 'Cultural Day Celebrations',
    category: 'Events',
    description: 'Students showcasing Ghanaian heritage through music, dance, and colourful regalia.',
    image: galleryCulture
  },
  {
    title: 'Digital Learning in Class',
    category: 'Campus',
    description: 'Students using tablets in class to access lessons and learning resources.',
    image: galleryAcademics
  },
  {
    title: 'Sports & Fitness',
    category: 'Sports',
    description: 'Students in their house colours keeping active with group exercise on the school field.',
    image: galleryStudents
  },
  {
    title: 'Our Classroom Blocks',
    category: 'Facilities',
    description: 'Spacious two-storey classroom blocks set around open grounds at the heart of our campus.',
    image: galleryAwards
  }
]

// Card 1: the newest story. Card 2: a pinned story (change the slug to pin another).
// If the pinned story is missing or is already the newest, card 2 falls back to the next newest.
const PINNED_STORY_SLUG = '2026-admissions-now-open'
const pinned = findStory(PINNED_STORY_SLUG)
const [newest, ...others] = latestNews(3)
const latest = [
  newest,
  pinned && pinned.slug !== newest.slug ? pinned : others.find((item) => item.slug !== newest.slug)
].filter(Boolean)
const events = upcomingEvents(3)
</script>

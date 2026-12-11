<template>
  <div class="about">
    <!-- Page Header -->
    <section class="bg-navy text-white pb-28 pt-32">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-5xl font-bold mb-4">About PRESEC, Berekum</h1>
        <p class="text-xl text-gray-300">Our Heritage, Our Mission, Our Vision</p>
      </div>
    </section>

    <!-- Mission, Vision, Values -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div class="text-center p-8 rounded-lg bg-gray-50 hover:shadow-xl transition-shadow duration-300">
            <div class="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-navy mb-4">Our Mission</h3>
            <p class="text-gray-700">
              To bring up well-balanced and disciplined individuals with the needed knowledge and skills for the socio-economic development of our country and the world.
            </p>
          </div>

          <div class="text-center p-8 rounded-lg bg-gray-50 hover:shadow-xl transition-shadow duration-300">
            <div class="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-navy mb-4">Our Vision</h3>
            <p class="text-gray-700">
              Nurturing holistic individuals for the world.
            </p>
          </div>

          <div class="text-center p-8 rounded-lg bg-gray-50 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="200">
            <div class="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-navy mb-4">Core Values</h3>
            <ul class="flex flex-wrap justify-center gap-2">
              <li
                v-for="value in coreValues"
                :key="value"
                class="rounded-full bg-white px-3 py-1 text-sm font-semibold text-navy ring-1 ring-navy/15"
              >{{ value }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- History -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold text-navy text-center mb-8" data-aos="fade-up">Our History</h2>
          <div ref="statsRef" class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div
              v-for="(stat, index) in stats"
              :key="stat.label"
              class="stat-card rounded-lg bg-white p-5 text-center shadow"
              :class="{ 'is-visible': statsVisible }"
              :style="{ transitionDelay: `${index * 120}ms` }"
            >
              <p class="text-3xl font-bold text-navy tabular-nums">{{ format(stat, displayed[index]) }}</p>
              <span class="stat-bar mx-auto mt-2 block h-0.5 rounded-full bg-muted-red" :style="{ transitionDelay: `${300 + index * 120}ms` }"></span>
              <p class="mt-2 text-sm text-gray-600">{{ stat.label }}</p>
            </div>
          </div>
          <div class="bg-white rounded-lg shadow-lg p-8" data-aos="fade-up">
            <p class="text-lg text-gray-700 leading-relaxed mb-4">
              The idea of establishing Presbyterian Senior High School, Berekum, was mooted by Berekum Emmanuel Congregation of the Presbyterian Church of Ghana in 1992.  Owing to the unquestionable popularity of the idea, the Berekum District Session of the church endorsed it for the school to be established.  A committee, chaired by Mr. James Kwaku Tuah (educationist), was set up to fast-track arrangements to start the school.  The district minister of the church at that time, Rev. E. A. Asiedu, spearheaded all the activities with the committee's support.
            </p>
            <p class="text-lg text-gray-700 leading-relaxed mb-4">
              On the 4th of March, 1993, the school was opened under the acting headship of Mr. Asante Boahen, a university graduate and a member of the Emmanuel congregation of the Presbyterian Church of Ghana at Berekum.  Forty (40) students were enrolled in the General Arts Course.  There were only two (2) full-time teachers and fourteen (14) part-time teachers from two (2) sister schools in Berekum, namely, Berekum Secondary School and Berekum Training College.  The two (2) non-teaching staff members were the accountant and the typist.
            </p>
            <p class="text-lg text-gray-700 leading-relaxed">
              As of the 2025/2026 academic year, the student population stood at 3,498, comprising 1,484 males and 2,014 females. The school currently has 187 staff: 145 teaching staff (109 males and 36 females) and 42 non-teaching staff (17 males and 25 females).
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Leadership -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-navy text-center mb-12" data-aos="fade-up">Our Leadership</h2>
        <!-- Head of school -->
        <div class="max-w-md mx-auto text-center" data-aos="zoom-in">
          <div class="w-48 h-48 md:w-56 md:h-56 bg-gradient-to-br from-navy to-blue-900 rounded-full mx-auto mb-5 flex items-center justify-center overflow-hidden ring-4 ring-muted-red/30 ring-offset-4 shadow-xl">
            <img v-if="head.photo" :src="head.photo" :alt="head.name" decoding="async" class="w-full h-full object-cover" />
            <svg v-else class="w-24 h-24 md:w-28 md:h-28 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
            </svg>
          </div>
          <h3 class="text-2xl md:text-3xl font-bold text-navy mb-2">{{ head.name }}</h3>
          <p class="inline-block bg-muted-red text-white text-sm font-semibold uppercase tracking-wider px-4 py-1 rounded-full mb-3">{{ head.position }}</p>
          <p class="text-gray-600">{{ head.description }}</p>
        </div>

        <!-- Connector to the assistants (larger screens) -->
        <div class="hidden md:block max-w-4xl mx-auto mt-10 mb-2" aria-hidden="true">
          <div class="w-px h-8 bg-navy/20 mx-auto"></div>
          <div class="h-px bg-navy/20 mx-[16.666%]"></div>
          <div class="grid grid-cols-3">
            <div v-for="n in assistants.length" :key="n" class="w-px h-8 bg-navy/20 mx-auto"></div>
          </div>
        </div>

        <!-- Assistant heads -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 max-w-4xl mx-auto mt-12 md:mt-0">
          <div
            v-for="(leader, index) in assistants"
            :key="leader.name"
            class="text-center"
            data-aos="fade-up"
            :data-aos-delay="150 + index * 100"
          >
            <div class="w-32 h-32 bg-gradient-to-br from-navy to-blue-900 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden shadow-md">
              <img v-if="leader.photo" :src="leader.photo" :alt="leader.name" loading="lazy" decoding="async" class="w-full h-full object-cover" />
              <svg v-else class="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-navy mb-1">{{ leader.name }}</h3>
            <p class="text-muted-red font-semibold text-sm mb-2">{{ leader.position }}</p>
            <p class="text-gray-600 text-sm">{{ leader.description }}</p>
          </div>
        </div>

        <!-- Key staff: administration and boarding/welfare -->
        <div class="max-w-6xl mx-auto mt-20 pt-14 border-t border-navy/10">
          <h3 class="text-2xl md:text-3xl font-bold text-navy text-center mb-2" data-aos="fade-up">Administration &amp; Welfare</h3>
          <p class="text-gray-600 text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
            The staff who keep the school running and look after our students every day.
          </p>
          <div class="grid grid-cols-1 xl:grid-cols-[3fr_4fr] gap-14 xl:gap-10">
            <div v-for="group in staffGroups" :key="group.title">
              <h4 class="text-sm font-semibold uppercase tracking-widest text-muted-red text-center mb-8" data-aos="fade-up">{{ group.title }}</h4>
              <div class="flex flex-wrap justify-center gap-x-6 xl:gap-x-4 gap-y-10">
                <div
                  v-for="(member, index) in group.members"
                  :key="member.position"
                  class="w-36 sm:w-40 xl:w-32 text-center"
                  data-aos="fade-up"
                  :data-aos-delay="index * 80"
                >
                  <div class="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden bg-gradient-to-br from-navy to-blue-900 flex items-center justify-center shadow-md">
                    <img v-if="member.photo" :src="member.photo" :alt="member.name || member.position" loading="lazy" decoding="async" class="w-full h-full object-cover" />
                    <svg v-else class="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <h5 v-if="member.name" class="font-bold text-navy leading-snug mb-2">{{ member.name }}</h5>
                  <h5 v-else class="italic text-gray-400 leading-snug mb-2">Name coming soon</h5>
                  <p class="inline-block bg-navy/5 text-navy text-xs font-semibold px-3 py-1 rounded-full ring-1 ring-navy/10">{{ member.position }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Motto & Anthem -->
    <section class="py-16 bg-navy text-white">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="text-4xl font-bold mb-8" data-aos="fade-up">Our Motto</h2>
          <p class="text-3xl italic mb-12" data-aos="fade-up">"Development Through Determination"</p>
          <div class="bg-white/10 rounded-lg p-8" data-aos="fade-up">
            <h3 class="text-2xl font-bold mb-4">School Anthem</h3>
            <p class="text-gray-300 italic">
              [School anthem lyrics would be displayed here - 
              a hymn celebrating the school's values, heritage, and aspirations]
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import headmistressPhoto from '@/assets/staff/headmistress.jpg'
import assistantHeadAcademicPhoto from '@/assets/staff/assistant-head-academic.jpg'
import assistantHeadAdministrationPhoto from '@/assets/staff/assistant-head-administration.jpg'
import assistantHeadDomesticPhoto from '@/assets/staff/assistant-head-domestic.jpg'
import bursarPhoto from '@/assets/staff/bursar.jpg'
import administratorPhoto from '@/assets/staff/administrator.jpg'
import counsellorPhoto from '@/assets/staff/counsellor.jpg'
import seniorHousemasterPhoto from '@/assets/staff/senior-housemaster.jpg'
import seniorHousemistressPhoto from '@/assets/staff/senior-housemistress.jpg'
import specialDutiesPhoto from '@/assets/staff/senior-housemaster-special-duties.jpg'

const coreValues = ['Dedication', 'Integrity', 'Discipline', 'Humility', 'Discipleship', 'Commitment']

// `from` is where the count-up starts (the year counts up from 1960, not 0)
const stats = [
  { value: 1993, from: 1960, label: 'Founded', isYear: true },
  { value: 3498, from: 0, label: 'Students' },
  { value: 145, from: 0, label: 'Teaching staff' },
  { value: 42, from: 0, label: 'Non-teaching staff' }
]

const format = (stat, n) => (stat.isYear ? String(n) : n.toLocaleString('en-US'))

// Count the figures up once, when they first scroll into view
const statsRef = ref(null)
const statsVisible = ref(false)
const displayed = ref(stats.map((s) => s.value))
let observer = null
let frame = null

function countUp() {
  const duration = 1800
  const start = performance.now()
  const easeOut = (t) => 1 - Math.pow(1 - t, 3)
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1)
    displayed.value = stats.map((s) => Math.round(s.from + (s.value - s.from) * easeOut(t)))
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}

onMounted(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !('IntersectionObserver' in window)) {
    statsVisible.value = true
    return
  }
  displayed.value = stats.map((s) => s.from)
  observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      statsVisible.value = true
      countUp()
      observer.disconnect()
    }
  }, { threshold: 0.4 })
  observer.observe(statsRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (frame) cancelAnimationFrame(frame)
})

// photo: square head-and-shoulders crop in src/assets/staff/, imported above
const leadership = [
  {
    name: 'Mrs. Rebecca Appiah-Mensah',
    position: 'Headmistress',
    photo: headmistressPhoto,
    description: 'Leading with vision and dedication to academic excellence and student development.'
  },
  {
    name: 'Mr. John Duah',
    position: 'Assistant Headmaster (Academic)',
    photo: assistantHeadAcademicPhoto,
    description: 'Overseeing curriculum development and maintaining high academic standards.'
  },
  {
    name: 'Mr. Dennis Opoku Mensah',
    position: 'Assistant Headmaster (Administration)',
    photo: assistantHeadAdministrationPhoto,
    description: 'Managing school operations and ensuring smooth administrative processes.'
  },
  {
    name: 'Rev. Asiamah Ernest',
    position: 'Assistant Headmaster (Domestic)',
    photo: assistantHeadDomesticPhoto,
    description: 'Fostering a disciplined and respectful school environment for all students.'
  }
]

// The first entry is the head of school; the rest are shown beneath
const [head, ...assistants] = leadership

// Key staff shown under the leadership.
// To add someone: fill in `name` (e.g. 'Mrs. Ama Mensah'), and for a photo
// put the image in src/assets/staff/, import it at the top of this script,
// and set `photo` to it. Leave `name` empty to show "Name coming soon".
const staffGroups = [
  {
    title: 'Administration & Support',
    members: [
      { position: 'Bursar', name: 'John Dorzie', photo: bursarPhoto },
      { position: 'Administrator', name: 'Kwasi Asubonteng', photo: administratorPhoto },
      { position: 'Guidance and Counselling Coordinator', name: 'Emmanuel Appiah', photo: counsellorPhoto }
    ]
  },
  {
    title: 'Boarding & Student Welfare',
    members: [
      { position: 'Senior Housemaster', name: 'Andrews Nunyou', photo: seniorHousemasterPhoto },
      { position: 'Senior Housemistress', name: 'Joyce Dede Nuertey', photo: seniorHousemistressPhoto },
      { position: 'Senior Housemaster (Special Duties)', name: 'Isaac Ferka Boateng', photo: specialDutiesPhoto },
      { position: 'Matron', name: '', photo: null }
    ]
  }
]
</script>

<style scoped>
.stat-card {
  opacity: 0;
  transform: translateY(16px) scale(0.97);
  transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
}

.stat-card.is-visible {
  opacity: 1;
  transform: none;
}

.stat-card.is-visible:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px -5px rgb(0 31 63 / 0.15);
  transition-delay: 0s !important;
}

.stat-bar {
  width: 0;
  transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.is-visible .stat-bar {
  width: 2rem;
}

@media (prefers-reduced-motion: reduce) {
  .stat-card,
  .stat-bar {
    transition: none;
  }
}
</style>

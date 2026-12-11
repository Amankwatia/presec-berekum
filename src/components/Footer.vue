<template>
  <footer class="bg-navy text-white pt-12 pb-6">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <!-- About Section -->
        <div>
          <h3 class="text-xl font-bold mb-4">PRESEC, Berekum</h3>
          <p class="text-gray-300 text-sm leading-relaxed">
            Shaping minds for a brighter tomorrow through academic excellence, 
            discipline, and innovation. Development through determination.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-xl font-bold mb-4">Quick Links</h3>
          <ul class="grid grid-cols-2 gap-x-6 gap-y-2">
            <li v-for="link in quickLinks" :key="link.path">
              <router-link 
                :to="link.path" 
                class="text-gray-300 hover:text-muted-red transition-colors duration-300 text-sm"
              >
                {{ link.name }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-xl font-bold mb-4">Contact Us</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li class="flex items-start">
              <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span>Berekum, Bono Region, Ghana</span>
            </li>
            <li class="flex items-center">
              <svg class="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <a href="mailto:presbyberekumshs@ges.gov.gh" class="hover:text-muted-red transition-colors">
                presbyberekumshs@ges.gov.gh
              </a>
            </li>
            <li class="flex items-start">
              <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <span class="flex flex-col">
                <a href="tel:+233352196098" class="hover:text-muted-red transition-colors">
                  +233 352 196 098
                </a>
                <a href="tel:+233540538403" class="hover:text-muted-red transition-colors">
                  +233 540 538 403
                </a>
              </span>
            </li>
          </ul>

          <!-- Social Media Links -->
          <div class="flex space-x-4 mt-4">
            <a href="https://web.facebook.com/profile.php?id=61592733478193" target="_blank" rel="noopener noreferrer" class="hover:text-muted-red transition-colors" aria-label="Facebook">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://x.com/presec_bkm" target="_blank" rel="noopener noreferrer" class="hover:text-muted-red transition-colors" aria-label="X (Twitter)">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@presec.berekum_official" target="_blank" rel="noopener noreferrer" class="hover:text-muted-red transition-colors" aria-label="TikTok">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.88 2.88 0 11-2-2.75V9.42a6.33 6.33 0 102 5.25V8.4a8.16 8.16 0 004.77 1.52V6.69h2.45z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        <p>&copy; {{ currentYear }} PRESEC, Berekum | All rights reserved | Powered by <a href="https://brightamankwatia.com" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2 hover:text-muted-red transition-colors">brightamankwatia.com</a> | ICT Department</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())

const quickLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'Academics', path: '/academics' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News & Events', path: '/news' },
  { name: 'Alumni', path: '/alumni' },
  { name: 'Contact', path: '/contact' }
]
</script>

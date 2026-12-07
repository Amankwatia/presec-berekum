<template>
  <div class="contact">
    <!-- Page Header -->
    <section class="bg-navy text-white pb-28 pt-32">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-5xl font-bold mb-4">Contact Us</h1>
        <p class="text-xl text-gray-300">We'd Love to Hear From You</p>
      </div>
    </section>

    <!-- Contact Information & Form -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <!-- Contact Information -->
          <div>
            <h2 class="text-3xl font-bold text-navy mb-6">Get in Touch</h2>
            <p class="text-gray-700 mb-8 leading-relaxed">
              Whether you have questions about admissions, our programs, or just want to learn more about 
              PRESEC, Berekum, we're here to help. Feel free to reach out to us through any of the following channels.
            </p>

            <!-- Contact Details -->
            <div class="space-y-6">
              <div class="flex items-start">
                <div class="flex-shrink-0 w-12 h-12 bg-navy rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-navy mb-1">Address</h3>
                  <p class="text-gray-700">PRESEC, Berekum<br>Berekum, Bono Region<br>Ghana</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="flex-shrink-0 w-12 h-12 bg-navy rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-navy mb-1">Phone</h3>
                  <p class="text-gray-700">
                    <a href="tel:+233540538403" class="hover:text-muted-red transition-colors">+233 540 538 403</a><br>
                    <a href="tel:+233507190086" class="hover:text-muted-red transition-colors">+233 507 190 086</a>
                  </p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="flex-shrink-0 w-12 h-12 bg-navy rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-navy mb-1">Email</h3>
                  <p class="text-gray-700">
                    <a href="mailto:presecbkm@gmail.com" class="hover:text-muted-red transition-colors">presecbkm@gmail.com</a><br>
                    <a href="mailto:presecbkm@gmail.com" class="hover:text-muted-red transition-colors">presecbkm@gmail.com</a>
                  </p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="flex-shrink-0 w-12 h-12 bg-navy rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-navy mb-1">Office Hours</h3>
                  <p class="text-gray-700">
                    Monday - Friday: 8:00 AM - 5:00 PM<br>
                    Saturday: 9:00 AM - 1:00 PM<br>
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <!-- Social Media -->
            <div class="mt-8">
              <h3 class="font-bold text-navy mb-4">Follow Us</h3>
              <div class="flex space-x-4">
                <a href="https://web.facebook.com/profile.php?id=61592733478193" class="w-10 h-10 bg-navy hover:bg-muted-red rounded-full flex items-center justify-center transition-colors">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://x.com/presec_bkm" class="w-10 h-10 bg-navy hover:bg-muted-red rounded-full flex items-center justify-center transition-colors">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" class="w-10 h-10 bg-navy hover:bg-muted-red rounded-full flex items-center justify-center transition-colors">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                  </svg>
                </a>
                <a href="https://www.tiktok.com/@presec.berekum_official" target="_blank" rel="noopener noreferrer" aria-label="TikTok" class="w-10 h-10 bg-navy hover:bg-muted-red rounded-full flex items-center justify-center transition-colors">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.88 2.88 0 11-2-2.75V9.42a6.33 6.33 0 102 5.25V8.4a8.16 8.16 0 004.77 1.52V6.69h2.45z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div data-aos="fade-up">
            <h2 class="text-3xl font-bold text-navy mb-6">Send Us a Message</h2>
            <form @submit.prevent="submitForm" class="space-y-6">
              <div>
                <label for="name" class="block text-gray-700 font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  v-model="form.name"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label for="email" class="block text-gray-700 font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  v-model="form.email"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label for="phone" class="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  v-model="form.phone"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label for="subject" class="block text-gray-700 font-semibold mb-2">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  v-model="form.subject"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy"
                  placeholder="Enter message subject"
                />
              </div>

              <div>
                <label for="message" class="block text-gray-700 font-semibold mb-2">Message *</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="5"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy resize-none"
                  placeholder="Enter your message"
                ></textarea>
              </div>

              <button
                type="submit"
                class="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                :disabled="sending"
              >
                {{ sending ? 'Sending…' : 'Send Message' }}
              </button>
            </form>

            <!-- Status Messages -->
            <div v-if="status === 'sent'" class="mt-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg" role="status">
              Thank you for your message! We'll get back to you soon.
            </div>
            <div v-else-if="status === 'mailto'" class="mt-6 bg-blue-50 border border-blue-300 text-navy px-4 py-3 rounded-lg" role="status">
              Your email app should now open with your message ready to send to
              <a :href="`mailto:${SCHOOL_EMAIL}`" class="font-semibold underline">{{ SCHOOL_EMAIL }}</a>.
              Please press <strong>Send</strong> there to deliver it. If nothing opened, email us directly at that address.
            </div>
            <div v-else-if="status === 'error'" class="mt-6 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg" role="alert">
              Sorry, your message could not be sent. Please check your connection and try again, or email us at
              <a :href="`mailto:${SCHOOL_EMAIL}`" class="font-semibold underline">{{ SCHOOL_EMAIL }}</a>.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-navy text-center mb-8" data-aos="fade-up">Find Us</h2>
        <div class="max-w-5xl mx-auto" data-aos="fade-up">
          <!-- Placeholder for Google Map -->
          <div class="bg-gradient-to-br from-navy to-blue-900 rounded-lg h-96 flex items-center justify-center">
            <div class="text-center text-white">
              <svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
              </svg>
              <p class="text-lg">Google Map Integration</p>
              <p class="text-sm text-gray-300">PRESEC, Berekum - Berekum, Bono Region, Ghana</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const SCHOOL_EMAIL = 'presecbkm@gmail.com'

// To deliver messages straight into a Google Sheet (no email app needed):
// create a Google Form with Name, Email, Phone, Subject and Message questions,
// then paste its /formResponse URL and entry IDs below (same steps as
// docs/alumni-registration-google-forms.md). Until then, the form opens the
// visitor's email app with the message pre-filled, so nothing is lost.
const GOOGLE_FORM_ACTION = '' // e.g. 'https://docs.google.com/forms/d/e/<FORM_ID>/formResponse'
const GOOGLE_FORM_FIELDS = {
  name: '',    // e.g. 'entry.123456789'
  email: '',
  phone: '',
  subject: '',
  message: ''
}

const emptyForm = () => ({ name: '', email: '', phone: '', subject: '', message: '' })
const form = ref(emptyForm())
const sending = ref(false)
const status = ref('') // '', 'sent', 'mailto', 'error'

function isGoogleFormConfigured() {
  return GOOGLE_FORM_ACTION.includes('/formResponse') &&
    Object.values(GOOGLE_FORM_FIELDS).every((id) => /^entry\.\d+$/.test(id))
}

function openEmailDraft() {
  const { name, email, phone, subject, message } = form.value
  const body = [
    message,
    '',
    '---',
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : ''
  ].filter((line) => line !== '').join('\n')
  window.location.href =
    `mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

async function submitForm() {
  status.value = ''

  if (!isGoogleFormConfigured()) {
    openEmailDraft()
    status.value = 'mailto'
    return
  }

  sending.value = true
  try {
    const data = new URLSearchParams()
    for (const [key, entryId] of Object.entries(GOOGLE_FORM_FIELDS)) {
      data.append(entryId, form.value[key])
    }
    // Google Forms doesn't send CORS headers; 'no-cors' still delivers the response
    await fetch(GOOGLE_FORM_ACTION, { method: 'POST', mode: 'no-cors', body: data })
    status.value = 'sent'
    form.value = emptyForm()
  } catch {
    status.value = 'error'
  } finally {
    sending.value = false
  }
}
</script>

// ---------------------------------------------------------------------------
// News & Events — the single place to add or edit stories and events.
// The home page, the News page and each story's own page all read from here.
//
// To add a news story, copy one block in `newsItems` and change it:
//   slug      – the story's web address: /news/<slug> (lowercase, hyphens, unique)
//   title     – headline
//   date      – 'YYYY-MM-DD' (newest stories show first automatically)
//   category  – short tag, e.g. 'Achievement', 'Event', 'Sports', 'Admissions'
//   summary   – one or two sentences shown on cards
//   body      – (optional) list of paragraphs for the full story page;
//               if left out, the summary is used
//   image     – (optional) a photo, e.g. import it at the top of this file
//
// To add an event, copy one block in `events`. Events whose date has passed
// are hidden from "Upcoming Events" automatically.
// ---------------------------------------------------------------------------

export const newsItems = [
  {
    slug: 'school-reopens-2026-academic-year',
    title: 'School Reopens for 2026 Academic Year',
    date: '2026-01-05',
    category: 'Announcement',
    summary:
      'PRESEC, Berekum warmly welcomes Form 3s and 2s back to campus for the start of the 2026 academic year. We look forward to another year of excellence and growth.'
  },
  {
     slug: '2026-admissions-now-open',
     title: '2026 Admissions Now Open',
     date: '2025-10-28',
     category: 'Admissions',
     summary:
       'Applications for the 2026 academic year are now being accepted. Prospective students are encouraged to complete their applications early.',
     body: [
       'Applications for the 2026 academic year are now being accepted. Prospective students are encouraged to complete their applications early.',
       'Visit our admissions page for more information on requirements and procedures.'
     ]
   },
  {
    slug: 'presec-berekum-wins-regional-nsmq',
    title: 'PRESEC Berekum Wins Regional NSMQ',
    date: '2025-11-10',
    category: 'Achievement',
    summary:
      'Our brilliant science students have once again proven their mettle by emerging as champions in the regional edition of the National Science and Maths Quiz.',
    body: [
      'Our brilliant science students have once again proven their mettle by emerging as champions in the regional edition of the National Science and Maths Quiz.',
      'The team displayed exceptional knowledge and quick thinking throughout the competition.'
    ]
  },
  {
    slug: 'new-ict-lab-inaugurated',
    title: 'New ICT Lab Inaugurated',
    date: '2025-11-05',
    category: 'Infrastructure',
    summary:
      'The school has commissioned a state-of-the-art ICT laboratory equipped with 50 modern computers and high-speed internet connectivity.',
    body: [
      'The school has commissioned a state-of-the-art ICT laboratory equipped with 50 modern computers and high-speed internet connectivity.',
      'This facility will enhance digital literacy among students and prepare them for the technology-driven future.'
    ]
  },
  {
    slug: 'science-fair-winners',
    title: 'Science Fair Winners',
    date: '2025-11-05',
    category: 'Achievement',
    summary:
      'Congratulations to our students who excelled at the Regional Science Fair, bringing home multiple awards.'
  },
  {
    slug: 'outstanding-wassce-results',
    title: 'Outstanding WASSCE Results',
    date: '2025-10-20',
    category: 'Achievement',
    summary:
      'PRESEC Berekum achieves a remarkable 98% pass rate in the 2025 WASSCE, with over 60% of students obtaining aggregate scores below 10.',
    body: [
      'PRESEC Berekum achieves a remarkable 98% pass rate in the 2025 WASSCE, with over 60% of students obtaining aggregate scores below 10.',
      'This outstanding performance reaffirms our commitment to academic excellence.'
    ]
  },
  {
    slug: 'alumni-homecoming-2025',
    title: 'Alumni Homecoming 2025',
    date: '2025-10-15',
    category: 'Event',
    summary:
      'Join us for the annual alumni reunion on December 15th, 2025. Reconnect with old classmates, share memories, and celebrate the legacy of PRESEC, Berekum.',
    body: [
      'Join us for the annual alumni reunion on December 15th, 2025. Reconnect with old classmates, share memories, and celebrate the legacy of PRESEC, Berekum.',
      'Registration is now open on the alumni portal.'
    ]
  },
  {
    slug: 'inter-house-sports-festival',
    title: 'Inter-House Sports Festival',
    date: '2025-10-08',
    category: 'Sports',
    summary:
      'The annual inter-house sports competition was a resounding success, with all four houses showcasing remarkable athletic talents.',
    body: [
      'The annual inter-house sports competition was a resounding success, with all four houses showcasing remarkable athletic talents.',
      'Red House emerged as the overall champion, claiming the coveted trophy.'
    ]
  }
]

export const events = [
  {
    title: 'Alumni Homecoming',
    date: '2025-12-15',
    description: 'Annual reunion for all PRESEC Berekum alumni',
    time: '10:00 AM - 5:00 PM',
    location: 'School Campus'
  },
  {
    title: 'End of Year Concert',
    date: '2025-12-20',
    description: 'Musical performances by students and special guests',
    time: '6:00 PM - 9:00 PM',
    location: 'School Auditorium'
  },
  {
    title: 'New Academic Year Begins',
    date: '2026-01-15',
    description: 'Reporting day for all students',
    time: '8:00 AM',
    location: 'School Campus'
  },
  {
    title: "Parents' Day",
    date: '2026-02-20',
    description: 'Meeting with parents and guardians',
    time: '9:00 AM - 3:00 PM',
    location: 'School Assembly Hall'
  }
]

// ---- Helpers used by the pages (no need to edit below) --------------------

// Parse 'YYYY-MM-DD' as a local date (not UTC) so it never shifts a day
const toDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const formatDate = (iso) =>
  toDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export const dayOf = (iso) => String(toDate(iso).getDate())
export const monthOf = (iso) => toDate(iso).toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()

export const sortedNews = () => [...newsItems].sort((a, b) => b.date.localeCompare(a.date))

export const latestNews = (count = 3) => sortedNews().slice(0, count)

export const findStory = (slug) => newsItems.find((item) => item.slug === slug)

export const upcomingEvents = (count = Infinity) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return events
    .filter((event) => toDate(event.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count)
}

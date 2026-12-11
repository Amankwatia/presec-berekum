// ---------------------------------------------------------------------------
// Search engine (SEO) details for each page.
// The app uses these for the browser tab title, and the build uses them to
// write a real HTML file per page plus sitemap.xml, so Google can index them.
// ---------------------------------------------------------------------------

export const SITE_URL = 'https://presecberekum.edu.gh'
export const SITE_NAME = 'PRESEC, Berekum'
export const SCHOOL_FULL_NAME = 'Presbyterian Senior High School, Berekum'

export const pageTitle = (title) => `${title} | ${SITE_NAME}`

export const pages = {
  '/': {
    title: 'PRESEC, Berekum | Presbyterian Senior High School, Berekum',
    description:
      'Official website of PRESEC, Berekum (Presbyterian Senior High School, Berekum) in the Bono Region of Ghana. Development through determination.'
  },
  '/about': {
    title: pageTitle('About Us'),
    description:
      'The history, mission, vision and leadership of Presbyterian Senior High School (PRESEC), Berekum, founded by the Presbyterian Church of Ghana.'
  },
  '/academics': {
    title: pageTitle('Academics'),
    description:
      'Programmes, departments and subjects offered at PRESEC, Berekum, and our WASSCE achievements.'
  },
  '/admissions': {
    title: pageTitle('Admissions'),
    description:
      'How to join PRESEC, Berekum: admission requirements, procedures and the school prospectus to download.'
  },
  '/gallery': {
    title: pageTitle('Gallery'),
    description: 'Photos of campus life, events, sports and students at PRESEC, Berekum.'
  },
  '/news': {
    title: pageTitle('News & Events'),
    description: 'The latest news, announcements and upcoming events at PRESEC, Berekum.'
  },
  '/alumni': {
    title: pageTitle('Alumni'),
    description:
      'The PRESEC, Berekum alumni community: notable old students, registration and ways to support the school.'
  },
  '/contact': {
    title: pageTitle('Contact Us'),
    description:
      'Contact PRESEC, Berekum in the Bono Region, Ghana: phone numbers, email, location map and a message form.'
  }
}

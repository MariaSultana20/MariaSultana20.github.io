// Projects (PLAN.md §3.6).
//
// Adding a screenshot later: drop the file into public/images/projects/ and set
//   image: '/images/projects/<file>'
// on the project. Until then the card shows a placeholder. No component changes needed.
//
// `cvBullets` are the bullet points the CV page (/cv/) shows for the project. The CV lists
// every project except the featured one (already under Experience) and any marked
// `hideOnCv: true`, which stay on the home page only.
//
// Links: open-source projects set `github`. Closed-source apps set `appStore` instead,
// and their card shows an App Store button.
import { projects as repoLinks, work } from './links'

// Filter tabs, in order. 'All' shows every non-featured project.
export const projectFilters = ['All', 'iOS', 'Flutter', 'Web']

export const projects = [
  {
    id: 'smartthings',
    featured: true,
    title: 'SmartThings — Samsung IoT App',
    category: 'iOS',
    date: 'Aug 2025 – Dec 2026',
    tech: ['Swift', 'UIKit', 'SwiftUI', 'WidgetKit', 'ActivityKit', 'Combine', 'Swift Concurrency'],
    description:
      "Samsung's smart-home app, used by millions to control IoT devices. I built and maintained iOS features at Samsung R&D Institute Bangladesh (SRBD).",
    // Featured card only: 3–4 highlight bullets.
    highlights: [
      'Proposed and delivered a proof-of-concept SwiftUI Widget (WidgetKit) and Live Activities for a core module',
      'Camera Service features for Ring, Arlo, Google Nest, Aqara, Aeotec and Matter cameras',
      'Refactored the Camera module, cutting module hang time by 30%, and fixed critical crashes with TDD',
      'Migrated reactive code from ReactiveSwift to Combine alongside Swift Concurrency',
      "Feature design with Samsung's Suwon HQ in a 50+ member engineering organization",
    ],
    appStore: work.smartThingsAppStore,
    image: '/images/projects/smartthings.webp',
  },
  {
    id: 'keepfresh',
    title: 'KeepFresh — iOS Expiry Tracker',
    category: 'iOS',
    date: 'Jul 2026 – Present',
    tech: ['Swift', 'UIKit', 'SwiftData', 'Firebase Auth'],
    description:
      'Tracks product expiry dates with a colour-coded inventory (expired / expiring soon / good), category search and filters, and local push reminders. Programmatic UIKit, MVVM-C, protocol-based services.',
    cvBullets: [
      'Built an iOS app that helps users cut food or product waste by tracking product expiry dates, featuring a color-coded (expired / expiring soon / good) inventory, category-based search and filtering, and scheduled local push reminders before items expire.',
      'Implemented in programmatic UIKit using MVVM-C architecture with local SwiftData persistence and protocol-based service boundaries for testability.',
    ],
    github: repoLinks.keepFresh,
    image: '/images/projects/keepfresh.webp',
  },
  {
    id: 'clima',
    hideOnCv: true,
    title: 'Clima — iOS Weather App',
    category: 'iOS',
    date: 'Jul 2026',
    tech: ['Swift', 'UIKit', 'Core Location', 'URLSession', 'Codable'],
    description:
      'Live weather for your current location or any searched city, from the OpenWeatherMap API. Delegate-based networking and JSON decoding, SF Symbols icons, light and dark mode.',
    cvBullets: [
      'Built a UIKit weather app showing live conditions for the current location (Core Location) or any searched city, from the OpenWeatherMap API.',
      'Implemented delegate-based networking with URLSession and Codable JSON decoding, with SF Symbols condition icons and light and dark mode.',
    ],
    github: repoLinks.clima,
    image: '/images/projects/clima.webp',
  },
  {
    id: 'quickdeal',
    title: 'QuickDeal — Marketplace Platform',
    category: 'Flutter',
    date: 'Jan 2025 – Jul 2025',
    tech: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Riverpod'],
    description:
      'Clients request quotes and vendors bid. Role-based access, real-time updates, digital agreements and payment workflows.',
    cvBullets: [
      'Built a marketplace where clients request quotes and vendors bid, with role-based access, real-time updates, digital agreements, and payment workflows.',
    ],
    github: repoLinks.quickDeal,
    image: '/images/projects/quickdeal.webp',
  },
  {
    id: 'smart-cafeteria',
    title: 'Smart Cafeteria App',
    category: 'Flutter',
    date: 'Mar 2024 – Oct 2024',
    tech: ['Flutter', 'Firebase'],
    description: 'Android food-ordering app for the campus cafeteria that cuts queues at peak hours.',
    cvBullets: ['Created an Android food-ordering app for a campus cafeteria, reducing queueing during peak hours.'],
    github: repoLinks.smartCafeteria,
    image: '/images/projects/smart-cafeteria.webp',
  },
  {
    id: 'bongojourney',
    title: 'BongoJourney — AI Tour Planner',
    category: 'Web',
    date: 'Aug 2023 – Dec 2023',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Flask'],
    description: 'Full-stack planner that generates personalised AI-assisted travel plans.',
    cvBullets: [
      'Built a full-stack tour-planning system that generates personalized, AI-assisted travel plans from user requirements.',
    ],
    github: repoLinks.bongoJourney,
    image: '/images/projects/bongojourney.webp',
  },
  {
    id: 'smart-printing',
    title: 'Smart Printing System',
    category: 'Web',
    date: 'Mar 2023 – Jul 2023',
    tech: ['React', 'Node.js', 'Express', 'Oracle SQL'],
    description: 'Find nearby print shops, place orders, track status, pay and leave reviews.',
    cvBullets: [
      'Created a full-stack app for finding nearby print shops, placing orders, tracking status, paying, and submitting reviews.',
    ],
    github: repoLinks.smartPrinting,
    image: '/images/projects/smart-printing.webp',
  },
]

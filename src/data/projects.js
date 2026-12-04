// Projects (PLAN.md §3.6).
//
// Adding a screenshot later: drop the file into public/images/projects/ and set
//   image: '/images/projects/<file>'
// on the project. Until then the card shows a placeholder. No component changes needed.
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
    date: 'Aug 2025 – Present',
    tech: ['Swift', 'UIKit', 'SwiftUI', 'WidgetKit', 'ActivityKit', 'Combine', 'Swift Concurrency'],
    description:
      "Samsung's smart-home app, used by millions to control IoT devices. I build and maintain iOS features at Samsung R&D Institute Bangladesh.",
    // Featured card only: 3–4 highlight bullets.
    highlights: [
      'Built a Home Screen Widget (WidgetKit) and Live Activities for a core module',
      'Camera Service features for Ring, Arlo, Google Nest, Aqara, Aeotec and Matter cameras',
      'Refactored the Camera module for faster loading and fixed critical crashes with TDD',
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
    github: repoLinks.keepFresh,
    image: '/images/projects/keepfresh.webp',
  },
  {
    id: 'clima',
    title: 'Clima — iOS Weather App',
    category: 'iOS',
    date: 'Jul 2026',
    tech: ['Swift', 'UIKit', 'Core Location', 'URLSession', 'Codable'],
    description:
      'Live weather for your current location or any searched city, from the OpenWeatherMap API. Delegate-based networking and JSON decoding, SF Symbols icons, light and dark mode.',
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
    github: repoLinks.smartPrinting,
    image: '/images/projects/smart-printing.webp',
  },
]

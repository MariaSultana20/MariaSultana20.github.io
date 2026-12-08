// Experience entries, newest first. Shared by the Experience timeline (home page) and the
// CV page (src/data/cv.js), so both always say the same thing.
// `kind` picks the icon in the timeline badge: 'mobile', 'qa', 'leadership' or 'mentoring'.
// `highlights` (optional) is the short version the home page shows first; its
// "View details" button reveals the full `bullets`. The CV always prints `bullets`.
import { work } from './links'

export const experience = [
  {
    id: 'samsung',
    kind: 'mobile',
    role: 'iOS Software Engineer, SmartThings iOS',
    organization: 'Samsung R&D Institute Bangladesh (SRBD)',
    period: 'Aug 2025 – Present',
    location: 'Dhaka, Bangladesh',
    link: { label: 'SmartThings on the App Store', cvLabel: '[App Store Link]', href: work.smartThingsAppStore },
    highlights: [
      'Building iOS features for SmartThings, an IoT app used by millions, in a 50+ member engineering organization.',
      'Refactored the Camera module, cutting hang time by 30%, and added support for Ring, Arlo, Google Nest, Aqara and Matter cameras.',
      'Migrated ReactiveSwift code to Combine and Swift Concurrency, and built a WidgetKit and Live Activities proof of concept.',
    ],
    bullets: [
      'Developed and maintained iOS features for SmartThings, a large-scale IoT application used by millions of users, within a cross-functional engineering organization of 50+ members.',
      'Completed the iOS onboarding training project with excellent results, building a full app from scratch in Swift and UIKit using MVVM-C, ReactiveSwift, and a Redux-style unidirectional data flow architecture (Store, Actions, Reducers, State), and achieved over 97% code coverage through Test-Driven Development (TDD).',
      'Proposed new features for the SmartThings app and delivered a proof of concept (POC) iOS Widget using WidgetKit and Live Activities for a core SmartThings module.',
      'Implemented Camera Service features supporting Ring, Arlo, Google Nest, Aqara, Aeotec, and Matter-based cameras.',
      'Refactored the Camera module, reducing module hang time by 30%; resolved critical production issues, including application crashes, and improved code maintainability through TDD.',
      'Migrated reactive code from ReactiveSwift to Combine on a tight timeline, modernizing the codebase with current Apple frameworks alongside Swift Concurrency.',
      "Collaborated with Samsung's Suwon headquarters (South Korea) on feature design, technical implementation, and business requirements.",
      'Created UML class, activity, and sequence diagrams that improved the clarity and usability of module documentation for engineering stakeholders.',
      'Leveraged agentic AI coding tools (Claude, OpenAI Codex, ChatGPT, Gemini) and Samsung internal AI tools to accelerate development and support code analysis workflows.',
    ],
    tech: ['Swift', 'UIKit', 'SwiftUI', 'WidgetKit', 'Live Activities', 'MVVM-C', 'ReactiveSwift', 'Combine', 'Swift Concurrency', 'Redux architecture', 'TDD'],
  },
  {
    id: 'nogor',
    kind: 'qa',
    role: 'Software Engineering Intern (Industrial Training), Quality Assurance',
    organization: 'Nogor Solutions Limited',
    period: 'Feb 2024 – Mar 2024',
    location: 'Gulshan, Dhaka, Bangladesh',
    highlights: ['Wrote the SRS and ran end-to-end testing, surfacing critical defects.'],
    bullets: [
      'Authored an SRS, performed end-to-end testing, surfaced critical defects, and recommended user-flow improvements using HCI principles.',
      'Collaborated with system analysts to understand architectural patterns and professional software-delivery practices.',
    ],
  },
  {
    id: 'mist-vp',
    kind: 'leadership',
    role: 'Vice President, Committee of Competitive Programming',
    organization: 'MIST Computer Club',
    period: 'Dec 2023 – Jun 2025',
    location: 'Dhaka, Bangladesh',
    bullets: ['Led committee operations and coordinated competitive-programming events for the university computer club.'],
  },
  {
    id: 'mist-member',
    kind: 'mentoring',
    role: 'Executive Member',
    organization: 'MIST Computer Club',
    period: 'May 2023 – Dec 2023',
    location: 'Dhaka, Bangladesh',
    bullets: ['Mentored junior students in competitive programming and structured problem-solving.'],
  },
]

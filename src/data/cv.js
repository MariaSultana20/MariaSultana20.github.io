// Content of the CV page (/cv/), copied from "Maria Sultana - CV.tex".
// The phone number from the CV is intentionally NOT included (see CLAUDE.md content rules).
//
// "Rich text": the CV mixes bold, italic and links inside one line, so text fields are
// arrays of parts, rendered by CvPage's <RichText>:
//   'plain text'                     → as-is
//   { b: parts }                     → bold   (LaTeX \textbf)
//   { i: parts }                     → italic (LaTeX \textit)
//   { link: url, text: 'label' }     → blue italic link (the template's \resumeLink)
// A plain string works anywhere a parts array does.
import { certificates, contact, contests, profiles, projects, publications, site, work } from './links'

const link = (url, text) => ({ link: url, text })

// LaTeX dates are written "Aug 2025 \textbf{--} Present": an en dash in bold.
const range = (from, to) => [from, ' ', { b: '–' }, ' ', to]

export const header = {
  name: 'Maria Sultana',
  headline: ['Software Engineer', 'iOS (Swift / SwiftUI / UIKit)', 'ICPC Regionalist'],
  // Each row of contact details; `icon` is a key into CvPage's ICONS map.
  contactRows: [
    [
      { icon: 'email', href: contact.email, text: contact.emailAddress },
      { icon: 'location', text: 'Dhaka, Bangladesh' },
    ],
    [
      { icon: 'linkedin', href: profiles.linkedin, text: 'linkedin.com/in/mariasultana20' },
      { icon: 'github', href: profiles.github, text: 'github.com/MariaSultana20' },
      { icon: 'website', href: site.url, text: site.label },
    ],
  ],
}

export const summary =
  'Software engineer with 1.3+ year of production iOS experience building Samsung SmartThings features. ' +
  'Delivers maintainable Swift applications using UIKit, SwiftUI, TDD, and modern concurrency, using agentic AI tools ' +
  'to accelerate delivery; brings strong algorithms foundations from 1,600+ solved problems and ICPC competition.'

export const experience = [
  {
    org: 'Samsung Research & Development Bangladesh (SRBD)',
    location: 'Dhaka, Bangladesh',
    role: ['iOS Software Engineer, SmartThings iOS ', link(work.smartThingsAppStore, '[App Store Link]')],
    dates: range('Aug 2025', 'Present'),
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
  },
  {
    org: 'Nogor Solutions Limited',
    location: 'Gulshan, Dhaka, Bangladesh',
    role: 'Software Engineering Intern (Industrial Training), Quality Assurance',
    dates: range('Feb 2024', 'Mar 2024'),
    bullets: [
      'Authored an SRS, performed end-to-end testing, surfaced critical defects, and recommended user-flow improvements using HCI principles.',
      'Collaborated with system analysts to understand architectural patterns and professional software-delivery practices.',
    ],
  },
  {
    org: 'MIST Computer Club',
    location: 'Dhaka, Bangladesh',
    role: 'Vice President, Committee of Competitive Programming',
    dates: range('Dec 2023', 'Jun 2025'),
    bullets: [
      'Led committee operations and coordinated competitive-programming events for the university computer club.',
    ],
  },
  {
    org: 'MIST Computer Club',
    location: 'Dhaka, Bangladesh',
    role: 'Executive Member',
    dates: range('May 2023', 'Dec 2023'),
    bullets: ['Mentored junior students in competitive programming and structured problem-solving.'],
  },
]

export const cvProjects = [
  {
    name: ['KeepFresh: iOS Expiry Tracker ', link(projects.keepFresh, 'GitHub')],
    tech: 'Swift, UIKit, SwiftData, Firebase Auth',
    dates: range('July 2026', 'Present'),
    bullets: [
      'Built an iOS app that helps users cut food or product waste by tracking product expiry dates, featuring a color-coded (expired / expiring soon / good) inventory, category-based search and filtering, and scheduled local push reminders before items expire.',
      'Implemented in programmatic UIKit using MVVM-C architecture with local SwiftData persistence and protocol-based service boundaries for testability.',
    ],
  },
  {
    name: ['QuickDeal: Marketplace Platform ', link(projects.quickDeal, 'GitHub')],
    tech: 'Flutter, Dart, Firebase, Supabase, Riverpod',
    dates: range('Jan 2025', 'July 2025'),
    bullets: [
      'Built a marketplace where clients request quotes and vendors bid, with role-based access, real-time updates, digital agreements, and payment workflows.',
    ],
  },
  {
    name: ['Smart Cafeteria App ', link(projects.smartCafeteria, 'GitHub')],
    tech: 'Flutter, Firebase',
    dates: range('Mar 2024', 'Oct 2024'),
    bullets: ['Created an Android food-ordering app for a campus cafeteria, reducing queueing during peak hours.'],
  },
  {
    name: ['BongoJourney: AI-Based Tour Planner ', link(projects.bongoJourney, 'GitHub')],
    tech: 'React.js, Node.js, Express, MongoDB, Flask',
    dates: range('Aug 2023', 'Dec 2023'),
    bullets: [
      'Built a full-stack tour-planning system that generates personalized, AI-assisted travel plans from user requirements.',
    ],
  },
  {
    name: ['Smart Printing System ', link(projects.smartPrinting, 'GitHub')],
    tech: 'React.js, Node.js, Express, Oracle SQL',
    dates: range('Mar 2023', 'July 2023'),
    bullets: [
      'Created a full-stack app for finding nearby print shops, placing orders, tracking status, paying, and submitting reviews.',
    ],
  },
]

// Papers: the title, then a second line with the authors (Maria in bold), venue and link.
export const cvPublications = [
  {
    content: { b: 'IoT Integrated Smart Aquarium Management System with Real-Time Water Quality Monitoring' },
    sub: [
      'F. M. Trisha, ',
      { b: 'M. Sultana' },
      ', A. Abdullah, M. S. Alam, and M. Akhtaruzzaman. ',
      { i: '2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)' },
      ', Rangpur, Bangladesh, July 2025. ',
      link(publications.smartAquarium, '[IEEE Xplore]'),
    ],
  },
  {
    content: { b: 'Automated Framework for Segmenting and Identifying Thyroid Nodules in Ultrasound Images' },
    sub: [
      'M. E. H. Marzun, ',
      { b: 'M. Sultana' },
      ', B. R. Binti, and T. M. S. Sazzad. ',
      { i: '2024 13th International Conference on Electrical and Computer Engineering (ICECE)' },
      ', Dhaka, Bangladesh, Dec 2024. ',
      link(publications.thyroidNodules, '[IEEE Xplore]'),
    ],
  },
]

// One-line items with an optional right-aligned `aside` and an optional second line `sub`
// (the LaTeX "\hfill" and "\\" inside \resumeItem).
export const problemSolving = [
  {
    content: [{ b: link(profiles.codeforces, 'Codeforces Specialist') }, ' (Highest Rating: 1441)'],
    aside: 'Handle: Maria_Sultana',
  },
  {
    content: [{ b: link(profiles.codechef, 'CodeChef 3-star') }, ' (Highest Rating: 1663)'],
    aside: 'Handle: maria_sultana',
  },
  {
    content: [
      'Solved 1,600+ problems across Codeforces, CodeChef, ',
      link(profiles.leetcode, 'LeetCode'),
      ', and other ',
      link(profiles.vjudge, 'online judges'),
      '.',
    ],
  },
]

export const programmingContests = [
  {
    content: { b: "6th / 104 teams, National Girls' Programming Contest 2022" },
    aside: [{ i: 'Feb 2023' }, ' | Team MIST_Object_Grind ', link(contests.ngpc2022, 'Standings')],
  },
  {
    content: { b: "7th / 140+ participants, Luna Shamsuddoha All Girls' Programming Contest 2023" },
    aside: [{ i: 'May 2023' }, ' ', link(contests.lunaShamsuddoha2023, 'Standings')],
  },
  {
    content: { b: '33rd / 309 teams, ICPC Asia Dhaka Regional Contest 2024' },
    aside: [{ i: 'Dec 2024' }, ' | Team MIST_FrostByte_2.0 ', link(contests.icpcDhaka2024, 'Standings')],
  },
  {
    content: { b: '56th / 114 teams, BUET Inter-University Programming Contest 2024' },
    aside: [{ i: 'Nov 2024' }, ' | Team MIST_FrostByte_2.0 ', link(contests.buetIupc2024, 'Standings')],
  },
]

export const cvAchievements = [
  {
    content: [
      { b: 'Notable programming-contest results:' },
      " 4th, Independence Day Programming Contest 2023; 6th, National Girls' Programming Contest 2022; 7th, Luna Shamsuddoha All Girls Programming Contest 2023; and 2nd runner-up, MIST Intra-Department Girls' Programming Contest.",
    ],
  },
  { content: { b: 'Runner-Up, MIST Solo Blind Contest' }, aside: { i: 'Oct 2023' } },
  {
    content: { b: 'Top 10, Robo Soccer, Chittagong Science Carnival 2.0' },
    aside: { i: 'May 2022' },
    sub: 'Team MIST_Black_Bird',
  },
  {
    content: [{ b: "Recipient, MIST Dean's Award" }, ' ', link(contests.mistDeansAward2022, 'View award')],
    aside: { i: '2022' },
  },
]

export const certifications = [
  {
    content: [
      { b: 'iOS & Swift: The Complete iOS App Development Bootcamp' },
      ' (60.5 hours), Udemy ',
      link(certificates.iosBootcamp, '[Certificate]'),
    ],
    aside: { i: 'Jun 2026' },
    sub: 'Built 15+ apps covering UIKit, SwiftUI, Auto Layout, Core Data, Realm, REST APIs and JSON parsing, Core Location, Firebase Cloud Firestore, CocoaPods, StoreKit in-app purchases, Core ML, Create ML, ARKit, and App Store submission.',
  },
  {
    content: [
      { b: 'Async/Await and Actors: Concurrency in Swift' },
      ', Udemy ',
      link(certificates.swiftConcurrency, '[Certificate]'),
    ],
    aside: { i: 'Jun 2026' },
    sub: 'Covered async/await, Actors, structured concurrency (async let, Task Groups), AsyncSequence, continuations for callback-based APIs, and data-race prevention in MVVM apps.',
  },
  {
    content: [
      { b: 'iOS & Swift: MVVM, Combine, SnapKit, Snapshot/UI/Unit Tests' },
      ', Udemy ',
      link(certificates.mvvmCombine, '[Certificate]'),
    ],
    aside: { i: 'Oct 2025' },
    sub: 'Built an MVVM app with Combine bindings and programmatic SnapKit layouts, covered by unit, UI, and snapshot tests.',
  },
  {
    content: [{ b: 'Python Fundamentals' }, ' Dept. of CSE, MIST, with Kiron and ASCEND'],
    aside: { i: 'July 2021' },
  },
]

export const cvSkills = [
  { label: 'Languages', value: 'C++, C, Swift, Kotlin, Java, Python, JavaScript, SQL, Bash' },
  {
    label: 'iOS',
    value:
      'SwiftUI, UIKit, Auto Layout, SnapKit, Combine, ReactiveSwift, Swift Concurrency (async/await, Actors), Core Data, Core Location, WidgetKit, Live Activities, AVFoundation, Core ML, ARKit, StoreKit, CocoaPods',
  },
  { label: 'Cross-Platform & Cloud', value: 'Flutter, Firebase (Auth, Cloud Firestore)' },
  { label: 'Web & Databases', value: 'React.js, Node.js, Express, Flask, MongoDB, Oracle SQL' },
  {
    label: 'Developer Tools',
    value:
      'Xcode, Instruments, Swift Package Manager, App Store Connect, CI/CD, Git, GitHub, GitHub CLI, Jira, Confluence, Slack',
  },
  {
    label: 'AI Tools',
    value: 'Claude, OpenAI Codex, ChatGPT, Gemini, Agentic AI Coding Workflows, Prompt Engineering',
  },
  {
    label: 'Practices',
    value:
      'Object-Oriented Programming, MVVM, MVVM-C, Redux Architecture (Unidirectional Data Flow), REST APIs, JSON, TDD, Unit/UI/Snapshot Testing, UML, Agile Collaboration',
  },
]

export const education = [
  {
    org: 'Military Institute of Science and Technology',
    location: 'Dhaka, Bangladesh',
    role: ['B.Sc. in Computer Science and Engineering; ', { b: 'CGPA: 3.73 out of 4.00' }],
    dates: range('Apr 2021', 'Jun 2025'),
  },
]

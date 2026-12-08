// Completed courses and certifications, newest first.
// Shared by the Achievements section (home page) and the CV page.
// `hours`, `description` and `certificate` are optional. `hideOnCv: true` keeps one off the CV page.
import { certificates } from './links'

export const certifications = [
  {
    id: 'ios-bootcamp',
    title: 'iOS & Swift: The Complete iOS App Development Bootcamp',
    provider: 'Udemy',
    hours: '60.5 hours',
    date: 'Jun 2026',
    description:
      'Built 15+ apps covering UIKit, SwiftUI, Auto Layout, Core Data, Realm, REST APIs and JSON parsing, Core Location, Firebase Cloud Firestore, CocoaPods, StoreKit in-app purchases, Core ML, Create ML, ARKit, and App Store submission.',
    certificate: certificates.iosBootcamp,
  },
  {
    id: 'swift-concurrency',
    title: 'Async/Await and Actors: Concurrency in Swift',
    provider: 'Udemy',
    date: 'Jun 2026',
    description:
      'Covered async/await, Actors, structured concurrency (async let, Task Groups), AsyncSequence, continuations for callback-based APIs, and data-race prevention in MVVM apps.',
    certificate: certificates.swiftConcurrency,
  },
  {
    id: 'mvvm-combine',
    title: 'iOS & Swift: MVVM, Combine, SnapKit, Snapshot/UI/Unit Tests',
    provider: 'Udemy',
    date: 'Oct 2025',
    description:
      'Built an MVVM app with Combine bindings and programmatic SnapKit layouts, covered by unit, UI, and snapshot tests.',
    certificate: certificates.mvvmCombine,
    hideOnCv: true,
  },
  {
    id: 'python-fundamentals',
    title: 'Python Fundamentals',
    provider: 'Dept. of CSE, MIST, with Kiron and ASCEND',
    date: 'July 2021',
    certificate: certificates.pythonFundamentals,
  },
]

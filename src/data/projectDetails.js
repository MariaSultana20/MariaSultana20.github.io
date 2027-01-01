// Extra content for each project's detail page (/projects/<id>/), keyed by the project's `id`
// in projects.js (which still holds the title, dates, tech tags, image and main link).
//
// Gathered from each project's GitHub README and source code (and, for SmartThings, the
// App Store listing and Maria's CV). It's static data: the site never calls GitHub at runtime.
//
// Fields (all optional except `overview`):
//   context   – one line about the setting: team, course, employer
//   overview  – paragraphs
//   sections  – [{ title, items: [bullet, …] }]
//   stack     – [{ label, value }] shown as a "Tech stack" table
//   links     – extra buttons besides the main GitHub / App Store link
import { projectExtras } from './links'

export const projectDetails = {
  smartthings: {
    context: 'Production app · Samsung R&D Institute Bangladesh (SRBD) · closed source',
    overview: [
      "SmartThings is Samsung's smart-home app. It connects, monitors and controls devices from hundreds of brands (Samsung TVs and appliances, Ring, Nest, Philips Hue and more) in one place, with scenes, routines, shared control, energy monitoring and notifications. On the App Store it holds a 4.6 rating from more than 870,000 reviews.",
      "I worked on the iOS app as part of a cross-functional engineering organisation of 50+ people, collaborating with Samsung's Suwon headquarters in South Korea on feature design, technical implementation and business requirements.",
    ],
    sections: [
      {
        title: 'What I worked on',
        items: [
          'Proposed new features and delivered a proof-of-concept iOS Widget built with SwiftUI and WidgetKit, plus Live Activities, for a core SmartThings module.',
          'Implemented Camera Service features supporting Ring, Arlo, Google Nest, Aqara, Aeotec and Matter-based cameras.',
          'Refactored the Camera module, reducing module hang time by 30%, and resolved critical production issues, including crashes, using TDD.',
          'Migrated reactive code from ReactiveSwift to Combine on a tight timeline, alongside Swift Concurrency.',
          'Created UML class, activity and sequence diagrams that made module documentation clearer for engineering stakeholders.',
        ],
      },
      {
        title: 'Onboarding project',
        items: [
          'Built a full app from scratch in Swift and UIKit with MVVM-C, ReactiveSwift and a Redux-style unidirectional data flow (Store, Actions, Reducers, State).',
          'Reached over 97% code coverage through Test-Driven Development, completing the training with excellent results.',
        ],
      },
    ],
    stack: [
      { label: 'Language', value: 'Swift' },
      { label: 'UI', value: 'UIKit, SwiftUI, WidgetKit, ActivityKit (Live Activities)' },
      { label: 'Reactive & async', value: 'Combine, ReactiveSwift, Swift Concurrency (async/await, Actors)' },
      { label: 'Practices', value: 'MVVM-C, TDD, unit testing, UML' },
      { label: 'Tools', value: 'Xcode, Instruments, Git, Jira, Confluence' },
    ],
  },

  keepfresh: {
    context: 'Personal project · iOS 17+',
    overview: [
      "Packaged food and household products get pushed to the back of a cupboard and forgotten until they've expired. KeepFresh lets you log what you own (name, category, quantity, purchase date, expiry date) and get a local notification before each item goes bad, with a traffic-light status (Good / Expiring Soon / Expired) driving the whole UI.",
      'It is built as a reference for iOS engineering practice: no storyboards, no third-party UI kits, a protocol-first service layer with in-memory fakes behind every real implementation, and unit tests around the parts that carry real logic.',
    ],
    sections: [
      {
        title: 'Features',
        items: [
          'Sign in with Apple, Google Sign-In and email/password, backed by Firebase Auth; sessions persist across launches.',
          'Add and edit items with category, quantity and unit, purchase and expiry dates, a note and a configurable reminder lead time.',
          'Smart reminder window: lead times that would fire before the purchase date are disabled with an inline explanation, so every saved reminder actually fires.',
          'Home dashboard with summary cards (All / Expired / Expiring Soon) and a preview of the five soonest-expiring items.',
          'Items list with search, a status filter, and category filter and sort menus.',
          'Local expiry notifications, with a Notifications tab listing everything scheduled.',
          'Dynamic Type, VoiceOver labels and full Dark Mode through dynamic system colours.',
        ],
      },
      {
        title: 'Engineering highlights',
        items: [
          'Protocol-first dependency injection with no singletons: auth, persistence and notifications are each injected, with a production implementation and an in-memory fake, so the whole app runs and is tested with zero network or disk.',
          'MVVM-C with UIKit-free ViewModels: Coordinators own navigation, and ViewModels are unit-tested in isolation.',
          'A single, pure ExpiryStatusCalculator owns the expiry rules, with an injected Date, Calendar and TimeZone, so DST and boundary cases are testable.',
          'Deterministic notification identifiers (expiry.<uuid>.<date>), so editing or deleting an item always replaces the right pending request and never leaks duplicates.',
          'A custom UISegmentedControl subclass that reports re-taps on the selected segment to open a custom-value editor.',
          'Reproducible screenshots rendered from seeded fakes by a script that drives the simulator.',
          '40+ unit tests across expiry-status logic, the repository contract and item-editor validation.',
        ],
      },
    ],
    stack: [
      { label: 'Language', value: 'Swift 5.9' },
      { label: 'UI', value: 'UIKit, 100% programmatic (no storyboards or XIBs)' },
      { label: 'Architecture', value: 'MVVM-C (Model–View–ViewModel–Coordinator)' },
      { label: 'Persistence', value: 'SwiftData (local-first)' },
      { label: 'Auth', value: 'Firebase Auth + GoogleSignIn-iOS (Apple / Google / email)' },
      { label: 'Notifications', value: 'UserNotifications (local scheduling)' },
      { label: 'Testing', value: 'XCTest, 40+ unit tests' },
    ],
  },

  clima: {
    context: 'Personal project',
    overview: [
      "Clima is a UIKit weather app that shows the current conditions for the user's location or any city they search for. It focuses on networking, JSON decoding, Core Location and delegate-based communication in a storyboard-driven app.",
    ],
    sections: [
      {
        title: 'Features',
        items: [
          'Live weather data from the OpenWeatherMap API.',
          'Current-location weather using Core Location.',
          'Manual city search through a text field.',
          'City name and temperature in Celsius, with SF Symbols condition icons.',
          'Light and dark mode visual assets.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'WeatherViewController manages the screen, user input, location requests and UI updates.',
          'WeatherManager builds API requests, fetches with URLSession, decodes JSON and reports results through a delegate.',
          'WeatherData is the Codable model of the API response; WeatherModel prepares display-ready values such as the formatted temperature and SF Symbol name.',
          'UI updates hop back to the main thread after the asynchronous network work.',
        ],
      },
    ],
    stack: [
      { label: 'Language', value: 'Swift' },
      { label: 'UI', value: 'UIKit, storyboards, SF Symbols' },
      { label: 'Frameworks', value: 'Core Location, URLSession, Codable' },
      { label: 'Patterns', value: 'Delegation (UITextFieldDelegate, custom protocols), MVC' },
    ],
  },

  quickdeal: {
    context: 'Team Flutterfly (3 members + mentor) · Learnathon by Geeky Solutions',
    overview: [
      'Businesses and individuals struggle to find the right vendor for customised products or services, and vendors lack one place to discover clients and bid on work. QuickDeal bridges the gap: clients post requests for quotes, vendors bid, and finalised projects are confirmed with digital agreements and payments.',
    ],
    sections: [
      {
        title: 'Features',
        items: [
          'Registration and login with role-based access control for clients and vendors.',
          'Clients add requests, view their RFQs, compare received bids and select a vendor.',
          'Vendors place bids and track them; bids update in real time through Supabase Realtime.',
          'Client dashboard, reusable UI components, light and dark themes, and English and Bangla localisation.',
          'Planned flows: payments, digital agreements, invoices, ratings and reviews.',
        ],
      },
      {
        title: 'Engineering',
        items: [
          'Feature-first Clean Architecture with the repository pattern: each feature split into domain (entities, repositories, use cases), data and presentation layers.',
          'Riverpod for state management.',
          'Multiple build flavours (dev, staging, prod) and app signing.',
          'SonarCloud quality gate in CI, plus an SRS document and dev logs in the repository.',
        ],
      },
    ],
    stack: [
      { label: 'Framework', value: 'Flutter, Dart' },
      { label: 'State', value: 'Riverpod' },
      { label: 'Backend', value: 'Firebase, Supabase (Realtime database)' },
      { label: 'Architecture', value: 'Feature-first Clean Architecture, repository pattern' },
      { label: 'Quality', value: 'SonarCloud, unit tests' },
      { label: 'Design', value: 'Figma' },
    ],
  },

  'smart-cafeteria': {
    context: 'Undergraduate Flutter project',
    overview: [
      'A Flutter app that streamlines the campus cafeteria: students browse the menu, place orders and track them in real time instead of queueing at peak hours.',
    ],
    sections: [
      {
        title: 'Features',
        items: [
          'Sign in with Firebase Authentication.',
          'Browse menu items with images, descriptions and prices.',
          'Add items to a cart and place orders.',
          'Stock management: availability is checked before an order is placed.',
          'Real-time order tracking from pending to completed.',
          'Item images uploaded to Firebase Storage; snackbars give instant feedback on every action.',
        ],
      },
    ],
    stack: [
      { label: 'Framework', value: 'Flutter, Dart' },
      { label: 'State & navigation', value: 'GetX' },
      { label: 'Backend', value: 'Firebase Authentication, Cloud Firestore, Firebase Storage' },
      { label: 'Other', value: 'Image Picker' },
    ],
    links: [{ label: 'Demo video', href: projectExtras.smartCafeteriaDemo }],
  },

  bongojourney: {
    context: 'University team project',
    overview: [
      "BongoJourney set out to be Bangladesh's first AI-powered comprehensive tour guide. Travellers enter their requirements and get a personalised plan of places to visit, then save plans and share experiences with a community.",
      'A machine-learning model, trained on a dataset of Chittagong visitors, recommends places from the budget, number of days, gender, whether children are coming, who you travel with, the season and how many places you want.',
    ],
    sections: [
      {
        title: 'Features',
        items: [
          'Sign up and sign in with hashed passwords (bcrypt) and JWT sessions.',
          'AI-generated plans of recommended places from your trip requirements.',
          'My Plan page to keep your trips, with Google Maps for locations.',
          'Community page for announcements and shared experiences, and a user profile with image uploads.',
          'A separate admin dashboard with charts for managing cities, spots and users.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'React front end (Material UI) talking to a Node.js / Express API with MongoDB through Mongoose.',
          'A Flask microservice exposes a /predict endpoint backed by scikit-learn Random Forest classifiers.',
          'Images are stored on Cloudinary; uploads go through Multer.',
        ],
      },
    ],
    stack: [
      { label: 'Front end', value: 'React, Material UI, React Router, Axios' },
      { label: 'Back end', value: 'Node.js, Express, MongoDB (Mongoose), JWT, bcrypt' },
      { label: 'ML service', value: 'Python, Flask, pandas, scikit-learn (Random Forest)' },
      { label: 'Admin', value: 'React + Vite, Material UI, ApexCharts' },
      { label: 'Media', value: 'Cloudinary, Multer' },
    ],
    links: [{ label: 'Prototype video', href: projectExtras.bongoJourneyDemo }],
  },

  'smart-printing': {
    context: 'University team project',
    overview: [
      'A full-stack platform for printing on campus and around town: customers find nearby print shops, choose a service, upload documents, place and pay for orders, track their status and leave reviews.',
      'The data lives in an Oracle database designed from an ER diagram into twelve related tables: customers, shops, shop owners, services, orders, order contents, payments and reviews, with separate phone-number tables.',
    ],
    sections: [
      {
        title: 'Features',
        items: [
          'Customer authentication.',
          'Search for print shops and browse the services each one offers.',
          'Select a service, upload the files to print and place an order.',
          'Track orders and payments, and review shops afterwards.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'React + Vite client styled with Tailwind CSS and Flowbite, with React Router and @react-pdf/renderer for generating PDF documents.',
          'Node.js / Express server talking to Oracle 11g through node-oracledb, with file uploads through Multer.',
          'Schema, ER diagram and SQL scripts are part of the repository.',
        ],
      },
    ],
    stack: [
      { label: 'Front end', value: 'React, Vite, Tailwind CSS, Flowbite' },
      { label: 'Back end', value: 'Node.js, Express, Multer' },
      { label: 'Database', value: 'Oracle 11g (node-oracledb), SQL' },
    ],
    links: [
      { label: 'Server code', href: projectExtras.smartPrintingServer },
      { label: 'Client code', href: projectExtras.smartPrintingClient },
    ],
  },
}

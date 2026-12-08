// Content of the CV page (/cv/), which is also printed to the downloadable PDF at build time.
//
// Most sections are BUILT from the same data files as the home page (experience.js,
// projects.js, contests.js, achievements.js, publications.js, certifications.js, profile.js),
// so the CV and the portfolio can't drift apart: edit those files and both update.
// Only the CV-specific parts (headline, contact rows, skills wording) are written here.
//
// "Rich text": the CV mixes bold, italic and links inside one line, so text fields are
// arrays of parts, rendered by CvPage's <RichText>:
//   'plain text'                     → as-is
//   { b: parts }                     → bold   (LaTeX \textbf)
//   { i: parts }                     → italic (LaTeX \textit)
//   { link: url, text: 'label' }     → blue italic link (the template's \resumeLink)
// A plain string works anywhere a parts array does.
import { contact, profiles, site } from './links'
import { location, name, summary as profileSummary } from './profile'
import { bulletText, experience as jobs } from './experience'
import { projects } from './projects'
import { codechef, codeforces, contestResults, problemsSolved } from './contests'
import { achievements, education as school } from './achievements'
import { me, publications } from './publications'
import { certifications as courses } from './certifications'

const link = (url, text) => ({ link: url, text })

// The phone number is shown ONLY in the CV header (and so in the CV PDF). It's kept in this
// file, not links.js, because only the CV page's bundle includes cv.js: that way the number
// isn't even in the JavaScript the home page downloads.
const phone = { href: 'tel:+8801757672780', text: '+880 1757 672780' }

// "Aug 2025 – Present" → LaTeX style "Aug 2025 **–** Present" (a bold en dash).
const range = (period) => {
  const [from, to] = period.split(' – ')
  return to ? [from, ' ', { b: '–' }, ' ', to] : period
}

// ['A', 'B', 'C'] → "A, B, and C", with `me` in bold (the usual citation style).
const authorList = (authors) =>
  authors.flatMap((author, index) => {
    const separator = index === 0 ? '' : index === authors.length - 1 ? (authors.length > 2 ? ', and ' : ' and ') : ', '
    return [separator, author === me ? { b: author } : author]
  })

export const header = {
  name,
  headline: ['Software Engineer', 'iOS · Cross-Platform · Web', 'ICPC Regionalist'],
  // Each row of contact details; `icon` is a key into CvPage's ICONS map.
  // The phone number appears here and nowhere else on the site.
  contactRows: [
    [
      { icon: 'phone', ...phone },
      { icon: 'email', href: contact.email, text: contact.emailAddress },
      { icon: 'location', text: location },
    ],
    [
      { icon: 'linkedin', href: profiles.linkedin, text: 'linkedin.com/in/mariasultana20' },
      { icon: 'github', href: profiles.github, text: 'github.com/MariaSultana20' },
      { icon: 'website', href: site.url, text: site.label },
    ],
  ],
}

export const summary = profileSummary

export const experience = jobs.map((job) => ({
  org: job.organization,
  location: job.location,
  role: job.link ? [`${job.role} `, link(job.link.href, job.link.cvLabel)] : job.role,
  dates: range(job.period),
  bullets: job.bullets.map(bulletText),
}))

// Every project except the featured one (SmartThings is the Samsung job above)
// and those marked `hideOnCv`.
export const cvProjects = projects
  .filter((project) => !project.featured && !project.hideOnCv)
  .map((project) => ({
    id: project.id,
    // "KeepFresh — iOS Expiry Tracker" → "KeepFresh: iOS Expiry Tracker"
    name: [`${project.title.replace(' — ', ': ')} `, link(project.github ?? project.appStore, 'GitHub')],
    tech: project.tech.join(', '),
    dates: range(project.date),
    bullets: project.cvBullets ?? [project.description],
  }))

// Papers: the title, then a second line with the authors (Maria in bold), venue and link.
export const cvPublications = publications.map((paper) => ({
  content: { b: paper.title },
  sub: [
    ...authorList(paper.authors),
    '. ',
    { i: paper.venue },
    `, ${paper.location}, ${paper.date}. `,
    link(paper.link, '[IEEE Xplore]'),
  ],
}))

// One-line items with an optional right-aligned `aside` and an optional second line `sub`
// (the LaTeX "\hfill" and "\\" inside \resumeItem).
export const problemSolving = [
  {
    content: [{ b: link(codeforces.url, `Codeforces ${codeforces.maxRank}`) }, ` (Highest Rating: ${codeforces.maxRating})`],
    aside: `Handle: ${codeforces.handle}`,
  },
  {
    content: [{ b: link(codechef.url, `CodeChef ${codechef.starsLabel}`) }, ` (Highest Rating: ${codechef.maxRating})`],
    aside: `Handle: ${codechef.handle}`,
  },
  {
    content: [
      `Solved ${problemsSolved.count} problems across Codeforces, CodeChef, `,
      link(profiles.leetcode, 'LeetCode'),
      ', and other ',
      link(profiles.vjudge, 'online judges'),
      '.',
    ],
  },
]

export const programmingContests = contestResults
  .filter((result) => !result.hideOnCv)
  .map((result) => ({
    content: { b: `${result.place}, ${result.contest}` },
    aside: [
      { i: result.date },
      result.team ? ` | ${result.team}` : '',
      result.standings ? ' ' : '',
      result.standings ? link(result.standings, 'Standings') : '',
    ],
  }))

export const cvAchievements = achievements.map((item) => ({
  content: [{ b: item.title }, item.link ? ' ' : '', item.link ? link(item.link.href, item.link.label) : ''],
  aside: item.date && { i: item.date },
  sub: item.team,
}))

// Every course except those marked `hideOnCv` (they still show on the home page).
export const certifications = courses
  .filter((course) => !course.hideOnCv)
  .map((course) => ({
    content: [
      { b: course.title },
      course.hours ? ` (${course.hours})` : '',
      `, ${course.provider}`,
      course.certificate ? ' ' : '',
      course.certificate ? link(course.certificate, '[Certificate]') : '',
    ],
    aside: { i: course.date },
    sub: course.description,
  }))

// The CV groups skills differently from the home page's sphere, so they're written out here.
export const cvSkills = [
  { label: 'Languages', value: 'C++, C, Swift, Kotlin, Java, Python, JavaScript, Dart, SQL, Bash' },
  {
    label: 'Mobile (iOS)',
    value:
      'SwiftUI, UIKit, Auto Layout, Combine, ReactiveSwift, Swift Concurrency (async/await, Actors), Core Data, SwiftData, Core Location, WidgetKit, Live Activities, AVFoundation, Core ML, ARKit, StoreKit, CocoaPods',
  },
  { label: 'Cross-Platform & Cloud', value: 'Flutter, Riverpod, Firebase (Auth, Cloud Firestore), Supabase' },
  { label: 'Web & Databases', value: 'React.js, Node.js, Express, Flask, MongoDB, Oracle SQL' },
  {
    label: 'Developer Tools',
    value:
      'Xcode, Instruments, Swift Package Manager, App Store Connect, CI/CD, Git, GitHub, GitHub CLI, Jira',
  },
  {
    label: 'AI Tools',
    value: 'Claude, OpenAI Codex, ChatGPT, Gemini, Agentic AI Coding Workflows, Prompt Engineering',
  },
  {
    label: 'Practices',
    value:
      'OOP, MVVM, MVVM-C, Redux (Unidirectional Data Flow), REST APIs, TDD, Unit/UI/Snapshot Testing, UML, Agile',
  },
]

export const education = [
  {
    org: school.institution.replace(' (MIST)', ''),
    location: school.location,
    role: [`${school.degree}; `, { b: school.cgpa }],
    dates: range(school.period),
  },
]

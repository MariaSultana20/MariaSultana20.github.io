// Every external link on the site lives here, so components import from one place.

export const resume = '/Maria-Sultana-CV.pdf'

// The CV as a web page (cv/index.html) and the project detail pages (/projects/<id>/).
export const cvPage = '/cv/'
export const projectPage = (id) => `/projects/${id}/`

export const site = {
  url: 'https://mariasultana20.github.io/',
  label: 'mariasultana20.github.io',
}

// Formspree form ID for the contact form: the part after /f/ in https://formspree.io/f/xzeelnpq
// Not a secret; it's visible in the page source by design. Messages go to Maria's inbox.
export const formspreeId = 'xzeelnpq'

export const contact = {
  email: 'mailto:mariasultanaprofessional@gmail.com',
  emailAddress: 'mariasultanaprofessional@gmail.com',
  // The phone number is NOT here on purpose: it lives in cv.js, which only the CV page loads.
}

export const profiles = {
  linkedin: 'https://www.linkedin.com/in/mariasultana20/',
  github: 'https://github.com/MariaSultana20',
  x: 'https://x.com/MariaSultana38',
  codeforces: 'https://codeforces.com/profile/Maria_Sultana',
  codechef: 'https://www.codechef.com/users/maria_sultana',
  leetcode: 'https://leetcode.com/u/Maria_Sultana/',
  vjudge: 'https://vjudge.net/user/13118910',
}

export const work = {
  smartThingsAppStore: 'https://apps.apple.com/us/app/smartthings/id1222822904',
}

export const projects = {
  keepFresh: 'https://github.com/MariaSultana20/KeepFresh',
  clima: 'https://github.com/MariaSultana20/Clima',
  quickDeal: 'https://github.com/Learnathon-By-Geeky-Solutions/flutterfly',
  smartCafeteria: 'https://github.com/MdSadiqulAlam/smart_cafeteria',
  bongoJourney: 'https://github.com/jawads12/BongoJourney.AI',
  smartPrinting: 'https://github.com/MariaSultana20/Smart-Printing-Shop',
}

// Extra links shown on the project detail pages.
export const projectExtras = {
  smartCafeteriaDemo: 'https://github.com/MdSadiqulAlam/smart_cafeteria/blob/main/SmartCafeteria_demo.mp4',
  bongoJourneyDemo: 'https://youtu.be/qewAy6irzoY',
  smartPrintingServer: 'https://github.com/MariaSultana20/Smart-Printing-Shop/tree/smart-printer-server',
  smartPrintingClient: 'https://github.com/MariaSultana20/Smart-Printing-Shop/tree/smart-printer-client',
}

// Published papers (CV page).
export const publications = {
  smartAquarium: 'https://ieeexplore.ieee.org/document/11171621',
  thyroidNodules: 'https://ieeexplore.ieee.org/document/11024738',
}

// Course certificates (CV page and the home page's Achievements section).
export const certificates = {
  iosBootcamp: 'https://ude.my/UC-bb2b1c90-5907-4c0a-963d-cc8c6c62e8d7',
  swiftConcurrency: 'https://ude.my/UC-53a0891f-fe5e-4e85-bc0a-dc6ff52d8942',
  mvvmCombine: 'https://ude.my/UC-90f2df43-f470-4839-a8ff-ecc3dbb75721',
  pythonFundamentals: 'https://drive.google.com/file/d/1MGIPtpjr0J19dUwyio8gnFccSPVuuH0U/view?usp=sharing',
}

export const contests = {
  ngpc2022: 'https://toph.co/c/national-girls-programming-contest-2022/standings',
  lunaShamsuddoha2023:
    'https://toph.co/c/luna-shamsuddoha-girls-in-ict-day-celebration-2023/standings',
  icpcDhaka2024: 'https://icpc.global/regionals/finder/Dhaka-2025/standings',
  buetIupc2024: 'https://toph.co/c/inter-university-buet-cse-fest-2024/standings',
  srbdCodeContest2024:
    'https://www.hackerrank.com/contests/srbd-code-contest-2024-round-1/leaderboard',
  metaHackerCup2024:
    'https://www.facebook.com/codingcompetitions/hacker-cup/2024/round-1/scoreboard',
  iutIupc2024: 'https://toph.co/c/iut-11th-national-ict-fest-2024/standings',
  iujpc2022: 'https://toph.co/c/sec-inter-university-junior-2022/standings',
  mistDeansAward2022:
    'https://drive.google.com/file/d/19-vv-w6y964bHpt4c3D1TkFoqPIJGpVF/view?usp=drive_link',
}

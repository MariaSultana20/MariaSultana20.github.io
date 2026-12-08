// Competitive programming content (PLAN.md §3.7).
// Shared by the Competitive Programming section (home page) and the CV page.
import { contests as standings, profiles } from './links'

// Static values, no live API call. Update these by hand when the rating changes.
export const codeforces = {
  handle: 'Maria_Sultana',
  maxRank: 'Specialist',
  maxRankColor: '#03a89e', // Codeforces' own colour for Specialist (cyan)
  maxRating: 1441,
  url: profiles.codeforces,
}

export const codechef = {
  handle: 'maria_sultana',
  starCount: 3, // a number, so the home page can count up to it
  starsLabel: '3-star', // the CV's wording
  maxRating: 1663,
  url: profiles.codechef,
}

// `value` is the number the home page counts up to; `count` is the text the CV prints.
const solved = 1600
export const problemsSolved = {
  value: solved,
  count: `${solved.toLocaleString('en-US')}+`, // "1,600+"
  judges: 'Codeforces, CodeChef, LeetCode and other judges',
}

// Newest first. `team` and `standings` are optional: leave one out and the
// card simply skips that line or link (like an optional property in Swift).
// `hideOnCv: true` keeps a result on the home page but off the CV.
export const contestResults = [
  {
    id: 'icpc-dhaka-2024',
    place: '33rd / 309 teams',
    contest: 'ICPC Asia Dhaka Regional Contest 2024',
    date: 'Dec 2024',
    team: 'Team MIST_FrostByte_2.0',
    standings: standings.icpcDhaka2024,
  },
  {
    id: 'buet-iupc-2024',
    place: '56th / 114 teams',
    contest: 'BUET Inter-University Programming Contest 2024',
    date: 'Nov 2024',
    team: 'Team MIST_FrostByte_2.0',
    standings: standings.buetIupc2024,
  },
  {
    id: 'srbd-code-contest-2024',
    hideOnCv: true,
    place: 'Advanced to Round 2',
    contest: 'SRBD Code Contest 2024',
    date: 'Sep 2024',
    standings: standings.srbdCodeContest2024,
  },
  {
    id: 'meta-hacker-cup-2024',
    place: 'Advanced to Round 2',
    contest: 'Meta Hacker Cup 2024',
    date: 'Sep 2024',
    standings: standings.metaHackerCup2024,
  },
  {
    id: 'drmc-2024',
    place: '9th',
    contest: '7th DRMC International Tech Carnival 2024 Onsite Programming Contest',
    date: 'May 2024',
    team: 'Team MISTerious',
  },
  {
    id: 'iut-iupc-2024',
    place: '57th / 113 teams',
    contest: 'IUT 11th National ICT Fest Programming Contest 2024',
    date: 'Apr 2024',
    team: 'Team MIST_decoders',
    standings: standings.iutIupc2024,
  },
  {
    id: 'luna-2023',
    place: '7th / 140+ participants',
    contest: "Luna Shamsuddoha All Girls' Programming Contest 2023",
    date: 'May 2023',
    standings: standings.lunaShamsuddoha2023,
  },
  {
    id: 'ngpc-2022',
    place: '6th / 104 teams',
    contest: "National Girls' Programming Contest 2022",
    date: 'Feb 2023',
    team: 'Team MIST_Object_Grind',
    standings: standings.ngpc2022,
  },
  {
    id: 'iujpc-2022',
    hideOnCv: true,
    place: '52nd / 82 teams',
    contest: 'Inter-University Junior Programming Contest 2022',
    date: 'Aug 2022',
    team: 'Team MIST_UpsideDown',
    standings: standings.iujpc2022,
  },
]

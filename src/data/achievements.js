// Achievements & Education. Shared by the Achievements section (home page) and the CV page.
// Contest placements with standings live in contests.js; these are the other awards.
// `kind` picks the tile's icon: 'contest', 'robotics' or 'award'. `date`, `team` and `link` are optional.
import { contests } from './links'

export const achievements = [
  { id: 'independence-2023', kind: 'contest', title: '4th, Independence Day Programming Contest 2023' },
  { id: 'mist-girls', kind: 'contest', title: "2nd Runner-Up, MIST Intra-Department Girls' Programming Contest" },
  { id: 'mist-blind', kind: 'contest', title: 'Runner-Up, MIST Solo Blind Contest', date: 'Oct 2023' },
  {
    id: 'robo-soccer',
    kind: 'robotics',
    title: 'Top 10, Robo Soccer, Chittagong Science Carnival 2.0',
    date: 'May 2022',
    team: 'Team MIST_Black_Bird',
  },
  {
    id: 'deans-award',
    kind: 'award',
    title: "Received MIST Dean's Award",
    date: '2022',
    link: { label: 'View award', href: contests.mistDeansAward2022 },
  },
]

// Numbers for the home page's CGPA gauge; `cgpa` is the text the CV prints.
const gpa = 3.73
const gpaScale = 4
export const education = {
  institution: 'Military Institute of Science and Technology (MIST)',
  degree: 'B.Sc. in Computer Science and Engineering',
  gpa,
  gpaScale,
  cgpa: `CGPA: ${gpa.toFixed(2)} out of ${gpaScale.toFixed(2)}`, // "CGPA: 3.73 out of 4.00"
  period: 'Apr 2021 – Jun 2025',
  location: 'Dhaka, Bangladesh',
}

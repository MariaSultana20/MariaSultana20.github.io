// Achievements & Education. Shared by the Achievements section (home page) and the CV page.
// Contest placements with standings live in contests.js; these are the other awards.
// `date`, `team` and `link` are optional.
import { contests } from './links'

export const achievements = [
  { id: 'independence-2023', title: '4th, Independence Day Programming Contest 2023' },
  { id: 'mist-girls', title: "2nd Runner-Up, MIST Intra-Department Girls' Programming Contest" },
  { id: 'mist-blind', title: 'Runner-Up, MIST Solo Blind Contest', date: 'Oct 2023' },
  {
    id: 'robo-soccer',
    title: 'Top 10, Robo Soccer, Chittagong Science Carnival 2.0',
    date: 'May 2022',
    team: 'Team MIST_Black_Bird',
  },
  {
    id: 'deans-award',
    title: "Received MIST Dean's Award",
    date: '2022',
    link: { label: 'View award', href: contests.mistDeansAward2022 },
  },
]

export const education = {
  institution: 'Military Institute of Science and Technology (MIST)',
  degree: 'B.Sc. in Computer Science and Engineering',
  cgpa: 'CGPA: 3.73 out of 4.00',
  period: 'Apr 2021 – Jun 2025',
  location: 'Dhaka, Bangladesh',
}

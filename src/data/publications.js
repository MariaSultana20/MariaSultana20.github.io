// Published papers, newest first. Shared by the Publications section (home page) and the CV page.
// `authors` are listed in paper order; the one equal to `me` is shown in bold.
import { publications as paperLinks } from './links'

export const me = 'M. Sultana'

export const publications = [
  {
    id: 'smart-aquarium',
    title: 'IoT Integrated Smart Aquarium Management System with Real-Time Water Quality Monitoring',
    authors: ['F. M. Trisha', 'M. Sultana', 'A. Abdullah', 'M. S. Alam', 'M. Akhtaruzzaman'],
    venue: '2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)',
    location: 'Rangpur, Bangladesh',
    date: 'July 2025',
    link: paperLinks.smartAquarium,
  },
  {
    id: 'thyroid-nodules',
    title: 'Automated Framework for Segmenting and Identifying Thyroid Nodules in Ultrasound Images',
    authors: ['M. E. H. Marzun', 'M. Sultana', 'B. R. Binti', 'T. M. S. Sazzad'],
    venue: '2024 13th International Conference on Electrical and Computer Engineering (ICECE)',
    location: 'Dhaka, Bangladesh',
    date: 'Dec 2024',
    link: paperLinks.thyroidNodules,
  },
]

import volunteersImg from '../assets/projects/volunteers-of-tanzania.jpg'
import educationImg from '../assets/projects/vot-mwanza-education.jpg'
import consultingImg from '../assets/projects/vot-consulting.jpg'
import staysImg from '../assets/projects/vot-stays.jpg'
import tripPilotImg from '../assets/projects/trippilot-ai.jpg'
import houseFindingImg from '../assets/projects/vot-house-finding.jpg'

// To add a project, add one object to this list. No component changes needed.
// image: import a screenshot from src/assets/projects/ (see the top of the file).
//        Leave it as null to show a placeholder.
// liveUrl / githubUrl: leave as '' to hide that button.
const projects = [
  {
    title: 'Volunteers of Tanzania',
    description:
      'Website for volunteer and internship placements in Mwanza, covering education, healthcare, childcare and conservation programs, with accommodation and transport.',
    image: volunteersImg,
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'Website',
    liveUrl: 'https://volunteertotanzania.com/',
    githubUrl: '',
  },
  {
    title: 'VOT Mwanza Education',
    description:
      'Online course catalogue where learners can sign up and enrol in courses such as childcare, hospitality and accounting.',
    image: educationImg,
    tags: ['WordPress', 'WooCommerce'],
    category: 'E-learning',
    liveUrl: 'https://votmwanza-edu.com/',
    githubUrl: '',
  },
  {
    title: 'VOT Consulting',
    description:
      'Website for a mineral exploration and mining consultancy in Tanzania, available in English, Swahili and French, with a client portal.',
    image: consultingImg,
    tags: ['Python', 'Django'],
    category: 'Website',
    liveUrl: 'https://www.votconsulting.net/',
    githubUrl: '',
  },
  {
    title: 'VOT Stays',
    description:
      'Booking platform for hotels, guesthouses and apartments across East Africa, where property owners can also apply to become hosts.',
    image: staysImg,
    tags: ['Python', 'Django'],
    category: 'Web App',
    liveUrl: 'https://votstays.com/',
    githubUrl: '',
  },
  {
    title: 'TripPilot AI',
    description:
      'AI travel planner that builds trips around your budget, with visa guidance and flight and hotel comparison.',
    image: tripPilotImg,
    tags: ['Python', 'Django', 'AI'],
    category: 'Web App',
    liveUrl: 'https://tripilotai.com/',
    githubUrl: '',
  },
  {
    title: 'VOT House Finding',
    description:
      'Rental listings for houses and rooms in Mwanza, with verified landlords, online booking and QR-verifiable contracts.',
    image: houseFindingImg,
    tags: ['Python', 'Django'],
    category: 'Web App',
    liveUrl: 'https://vothousefinding.com/',
    githubUrl: '',
  },
]

export default projects

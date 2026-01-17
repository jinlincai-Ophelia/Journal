
export type Category = 'Education' | 'Work' | 'Love' | 'Life';

export interface TimelineEvent {
  id: string;
  year: string;
  month?: string;
  title: string;
  description: string;
  category: Category;
  location?: string;
  icon?: string;
  sentiment?: 'positive' | 'negative' | 'neutral';
}

export const timelineData: TimelineEvent[] = [
  {
    id: '1',
    year: '2022 - 2023',
    title: 'London: The Master\'s Journey',
    description: 'Studied abroad in London and successfully obtained my Master\'s degree. A time of academic growth.',
    category: 'Education',
    location: 'London, UK',
    icon: 'GraduationCap',
    sentiment: 'positive'
  },
  {
    id: '2',
    year: '2023',
    month: 'Late',
    title: 'Beijing: Highs & Heartbreak',
    description: 'Secured a high-paying job in Beijing. However, this period was marked by the pain of a long-distance relationship, a breakup, and heartbreak.',
    category: 'Love',
    location: 'Beijing, CN',
    icon: 'HeartCrack',
    sentiment: 'negative'
  },
  {
    id: '3',
    year: '2023',
    month: 'Dec',
    title: 'The First Fall',
    description: 'Experienced being laid off for the first time in my life. A moment of uncertainty.',
    category: 'Work',
    location: 'Beijing, CN',
    icon: 'Briefcase',
    sentiment: 'negative'
  },
  {
    id: '4',
    year: '2024',
    month: 'Early',
    title: 'Return to London',
    description: 'Went back to London to apply for the PSW visa and start the job hunt. Briefly returned to China before heading back in February.',
    category: 'Life',
    location: 'London, UK',
    icon: 'Plane',
    sentiment: 'neutral'
  },
  {
    id: '4.5',
    year: '2024',
    month: 'Feb',
    title: 'Another Heartbreak',
    description: 'Experienced another breakup shortly after returning to London. A difficult emotional blow amidst the pressure of settling down.',
    category: 'Love',
    location: 'London, UK',
    icon: 'HeartCrack',
    sentiment: 'negative'
  },
  {
    id: '4.8',
    year: '2024',
    month: 'Feb - Apr',
    title: 'The Landlord Nightmare',
    description: 'Encountered a terrible landlord family. A stressful living situation that tested my patience and resilience.',
    category: 'Life',
    location: 'London, UK',
    icon: 'Home',
    sentiment: 'negative'
  },
  {
    id: '5',
    year: '2024',
    month: 'Mar',
    title: 'A New Connection',
    description: 'Met S. A bright spot amidst the job hunting grind.',
    category: 'Love',
    location: 'London, UK',
    icon: 'Heart',
    sentiment: 'positive'
  },
  {
    id: '6',
    year: '2024',
    month: 'May',
    title: 'UCL Journey Begins',
    description: 'Started working at UCL. The contract was intermittent, marking the start of a new professional chapter.',
    category: 'Work',
    location: 'London, UK',
    icon: 'Building2',
    sentiment: 'positive'
  },
  {
    id: '7',
    year: '2025',
    month: 'Jan',
    title: 'Brief Homecoming',
    description: 'Returned to China for a short period before the final stint at UCL.',
    category: 'Life',
    location: 'China',
    icon: 'Home',
    sentiment: 'neutral'
  },
  {
    id: '8',
    year: '2025',
    month: 'Apr - Jun',
    title: 'The End of UCL',
    description: 'Returned to UCL for the final months of work. The contract officially ended in June.',
    category: 'Work',
    location: 'London, UK',
    icon: 'DoorClosed',
    sentiment: 'neutral'
  },
  {
    id: '9',
    year: '2025',
    month: 'Mid',
    title: 'Office Politics',
    description: 'Faced workplace politics. Despite ranking first in the interview, I lost the job opportunity. A harsh lesson.',
    category: 'Work',
    location: 'London, UK',
    icon: 'Frown',
    sentiment: 'negative'
  },
  {
    id: '10',
    year: '2025 - 2026',
    month: 'Aug - Dec',
    title: 'Finding My Way',
    description: 'Returned to China. Learned web development and ran self-media accounts. Teaching adult students (one is a tech company founder), though children students are intermittent.',
    category: 'Life',
    location: 'China',
    icon: 'Compass',
    sentiment: 'positive'
  },
  {
    id: '11',
    year: '2026',
    month: 'Jan',
    title: 'New Beginnings & Actions',
    description: 'Submitted resumes to LSE and an EduTech company (Jan 8). Focusing on "AI for Everyone" course and interview prep (Jan 9). Waiting for Jeff\'s recommendation.',
    category: 'Work',
    location: 'China',
    icon: 'Rocket',
    sentiment: 'positive'
  }
];

import type { TaskKey } from '@/lib/site-config'

export type TaskPageVoice = {
  eyebrow: string
  headline: string
  description: string
  filterLabel: string
  secondaryNote: string
  chips: string[]
}

export const taskPageVoices = {
  article: {
    eyebrow: 'Editorial',
    headline: 'Long-form pieces filed to the desk.',
    description: 'Essays, guides and story-led posts. Paced for reading, not scrolling.',
    filterLabel: 'Choose editorial topic',
    secondaryNote: 'Reading surfaces need space, hierarchy, and fewer distractions.',
    chips: ['Editorial pace', 'Topic filters', 'Long-read friendly'],
  },
  classified: {
    eyebrow: 'Noticeboard',
    headline: 'Short-run notices and time-sensitive offers.',
    description: 'Fast to scan, direct in language — for entries that expire.',
    filterLabel: 'Filter noticeboard category',
    secondaryNote: 'Urgency and clear action come before decoration.',
    chips: ['Fast scan', 'Offers', 'Action cues'],
  },
  sbm: {
    eyebrow: 'Collections',
    headline: 'Curated shelves of links worth keeping.',
    description: 'Reference collections, tool lists and grouped resources — filed by shelf.',
    filterLabel: 'Filter collection',
    secondaryNote: 'Curated shelves need grouping and calm metadata.',
    chips: ['Collections', 'Shelves', 'Reference flow'],
  },
  profile: {
    eyebrow: 'People',
    headline: 'People and profiles behind the shelf.',
    description: 'Contributors, businesses and named profiles — the humans and brands behind entries.',
    filterLabel: 'Filter profile category',
    secondaryNote: 'Identity and credibility come before the grid.',
    chips: ['Identity first', 'Trust cues', 'Contributor cards'],
  },
  pdf: {
    eyebrow: 'Reference Library',
    headline: 'Downloadable guides, briefs and technical references.',
    description:
      'The library holds references in open formats — each entry has category, page count, file size, uploader and a preview.',
    filterLabel: 'Filter reference type',
    secondaryNote: 'Format, size and category come before decoration.',
    chips: ['Downloadable', 'Open formats', 'Metadata-forward'],
  },
  listing: {
    eyebrow: 'Local Directory',
    headline: 'Verified local records — searchable and reviewed.',
    description:
      'Every record has location, contact, category and hours where relevant. Verified by the desk before it files to the shelf.',
    filterLabel: 'Filter directory category',
    secondaryNote: 'Comparison, location and direct action come first.',
    chips: ['Verified records', 'Location-first', 'Direct contact'],
  },
  image: {
    eyebrow: 'Visuals',
    headline: 'Gallery-first visual entries.',
    description: 'Photography, imagery and gallery-led posts — image before caption.',
    filterLabel: 'Filter visual category',
    secondaryNote: 'Let the image carry the row before the caption does.',
    chips: ['Gallery', 'Visual-first', 'Portfolio mood'],
  },
} satisfies Record<TaskKey, TaskPageVoice>

import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Local Directory + Reference Library',
      description:
        'A dark, focused platform pairing a searchable local directory with a curated reference library — every entry reviewed by the desk before it goes live.',
      openGraphTitle: 'Local Directory + Reference Library',
      openGraphDescription:
        'Verified local records above, downloadable references below. Search once, keep both.',
      keywords: ['local directory', 'business directory', 'reference library', 'downloadable guides'],
    },
    hero: {
      badge: 'Directory · Reference Library',
      title: ['Find the record.', 'Keep the reference.'],
      description:
        'A single, focused surface for two things: a searchable directory of verified local records, and a growing library of downloadable references, briefs and field guides.',
      primaryCta: { label: 'Browse the directory', href: '/listings' },
      secondaryCta: { label: 'Open the library', href: '/pdf' },
      searchPlaceholder: 'Search records, guides or categories',
      focusLabel: 'Explore',
      featureCardBadge: 'Latest into the shelf',
      featureCardTitle: 'Newest entries shape the front page.',
      featureCardDescription:
        'Recent records and references stay at the front so the page always reflects what the desk is filing now.',
    },
    intro: {
      badge: 'What this is',
      title: 'One place for two useful things — verified records and downloadable references.',
      paragraphs: [
        'The directory holds real, verified entries with location, contact and category. The library holds references worth keeping — briefs, guides and technical writeups.',
        'They live on the same shelf so a search can return either kind of result and the reader can jump between them without switching sites.',
        'Everything is reviewed by the desk before it publishes. No auto-scraped records, no auto-uploaded files.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Verified local records with location, hours and direct contact paths.',
        'Downloadable references, briefs and guides in open formats.',
        'A single dark surface — no ad-heavy sidebars, no autoplay video.',
        'Editorial review before anything goes live.',
      ],
      primaryLink: { label: 'Browse the directory', href: '/listings' },
      secondaryLink: { label: 'Open the library', href: '/pdf' },
    },
    cta: {
      badge: 'Add something worth keeping',
      title: 'Submit a record. Share a reference.',
      description:
        'The shelf grows from what the community submits. Add a verified place, or upload a reference the desk should keep.',
      primaryCta: { label: 'Submit a record', href: '/create' },
      secondaryCta: { label: 'Contact the desk', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest in {label}',
      descriptionSuffix: 'Newest entries filed to this shelf.',
    },
  },
  about: {
    badge: 'About the platform',
    title: 'One shelf for records and references — reviewed, filed, kept.',
    description: `${slot4BrandConfig.siteName} is a directory + reference library on a single dark surface. Every record is verified. Every reference is reviewed before it publishes.`,
    paragraphs: [
      'The site was built to solve two adjacent problems at once — finding a real local record without wading through ad walls, and finding a downloadable reference without paying for a paywalled report.',
      'The directory keeps entries editable, searchable and filterable by category and location. The library keeps references in open formats with clear metadata: pages, file size, category, uploader.',
      'Everything is reviewed by the desk. Nothing publishes automatically, and nothing is behind a login wall.',
    ],
    values: [
      {
        title: 'Verified before filed',
        description:
          'Directory records are checked against a real contact, address or web presence before the desk publishes them. If the record can’t be verified, it stays in the queue.',
      },
      {
        title: 'Open formats only',
        description:
          'References in the library are downloadable in open formats. No walled previews, no lead-gen forms, no “enter your email to open the file”.',
      },
      {
        title: 'One dark, focused surface',
        description:
          'A single reading canvas — no ad-heavy sidebars, no autoplay carousels, no cookie-wall interstitial. Just the record, or just the reference.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact the ${slot4BrandConfig.siteName} desk`,
    title: 'Tell the desk what you’re trying to file, fix or find.',
    description:
      'Whether you’re submitting a record for the directory, uploading a reference for the library, correcting an entry, or flagging something the desk should look at — this form routes it to the right pair of eyes.',
    formTitle: 'Send a message',
  },

  search: {
    metadata: {
      title: 'Search — records and references',
      description: 'Search across every directory record and reference filed to the shelf.',
    },
    hero: {
      badge: 'Search the shelf',
      title: 'One search across every record and reference.',
      description:
        'Type a place, a category, a reference title, or a topic. Results include both directory records and references — filter by kind after.',
      placeholder: 'Search records, references, categories…',
    },
    resultsTitle: 'Everything filed to the shelf',
  },
  create: {
    metadata: {
      title: 'Submit — record or reference',
      description: 'Submit a directory record or upload a reference for the desk to review.',
    },
    locked: {
      badge: 'Contributor access',
      title: 'Sign in to submit a record or reference.',
      description:
        'An account lets you submit directory records, upload references, save drafts and follow the review status of each submission.',
    },
    hero: {
      badge: 'Contributor desk',
      title: 'File a record. Upload a reference.',
      description:
        'Pick what you’re submitting — a directory record with location and contact, or a reference with metadata and category — then walk through the fields.',
    },
    formTitle: 'Submission details',
    submitLabel: 'Send to the desk',
    successTitle: 'Sent. The desk will review shortly.',
  },
  auth: {
    login: {
      metadataDescription: 'Sign in to the contributor desk.',
      badge: 'Contributor access',
      title: 'Sign in and keep filing.',
      description:
        'Your account holds saved drafts, submissions in review, and the records and references you’ve added to the shelf.',
      formTitle: 'Sign in',
      submitLabel: 'Continue',
      noAccount: 'No account matched. Create one first, then sign in.',
      success: 'Signed in. Redirecting…',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Create an account and submit to the shelf.',
      badge: 'Join the desk',
      title: 'Create an account and start filing.',
      description:
        'An account unlocks submitting directory records, uploading references, saving drafts and tracking each submission through review.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters.',
      success: 'Account created. Redirecting…',
      loginCta: 'Sign in',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'More from the desk',
      fallbackTitle: 'Editorial',
    },
    listing: {
      relatedTitle: 'More directory',
      fallbackTitle: 'Directory record',
    },
    image: {
      relatedTitle: 'More visuals',
      fallbackTitle: 'Visual',
    },
    profile: {
      relatedTitle: 'Related contributors',
      fallbackDescription: 'Profile details will appear here once filed.',
      visitButton: 'Visit official site',
    },
    pdf: {
      relatedTitle: 'More references',
      fallbackTitle: 'Reference',
    },
  },
} as const

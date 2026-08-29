export type Species = 'dog' | 'cat' | 'other'

export type Trait =
  | 'playful'
  | 'dramatic'
  | 'loyal'
  | 'sarcastic'
  | 'affectionate'
  | 'mischievous'
  | 'anxious'

export const TRAITS: Trait[] = [
  'playful',
  'dramatic',
  'loyal',
  'sarcastic',
  'affectionate',
  'mischievous',
  'anxious',
]

export const SPECIES_OPTIONS: { value: Species; label: string }[] = [
  { value: 'dog', label: 'Dog' },
  { value: 'cat', label: 'Cat' },
  { value: 'other', label: 'Other' },
]

const SPECIES_HOOKS: Record<Species, string[]> = {
  dog: [
    'I just heard the word “walk,” and now my whole body is a metronome.',
    'I have inspected every corner of this house for crumbs. Results: promising.',
    'If the doorbell rings, I will handle security. Loudly.',
  ],
  cat: [
    'I knocked something off the shelf for science. The science was sound.',
    'That sunbeam is booked under my name for the next three hours.',
    'I heard the treat bag. I am suddenly very available.',
  ],
  other: [
    'I have opinions about snack timing, and they are correct.',
    'I am currently accepting pets, praise, and possibly a second breakfast.',
    'My schedule today: vibe, snack, dramatic sigh, repeat.',
  ],
}

const TRAIT_LINES: Record<Trait, string[]> = {
  playful: [
    'Want to play? I already decided yes for both of us.',
    'I invented a game involving your sock. You’re welcome.',
  ],
  dramatic: [
    'I have not been fed in… what feels like forever. History will remember this.',
    'When you left for five minutes, I staged a tiny opera about abandonment.',
  ],
  loyal: [
    'Wherever you go, I’m already halfway there in my heart.',
    'You are my favorite human. This is not up for debate.',
  ],
  sarcastic: [
    'Oh sure, “just one more email.” I’ve heard that before.',
    'Fascinating choice, ignoring the toy I dropped at your feet.',
  ],
  affectionate: [
    'Come closer. I have important nuzzles to deliver.',
    'I love you more than the squeaky toy, and that is saying a lot.',
  ],
  mischievous: [
    'If anything is missing, I know nothing. Especially about the trash.',
    'I may have “rearranged” a few things. Art is subjective.',
  ],
  anxious: [
    'Is everything okay? Blink twice if the vacuum is coming back.',
    'I checked the window seventeen times. Still vigilant.',
  ],
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]!
}

/** Build a short first-person pet message from name, species, and traits. */
export function generatePetMessage(
  name: string,
  species: Species,
  traits: Trait[],
): string {
  const petName = name.trim() || 'Your pet'
  const hook = pick(SPECIES_HOOKS[species])
  const traitLines = traits.map((trait) => pick(TRAIT_LINES[trait]))
  const closer = pick([
    `Love, ${petName}.`,
    `— ${petName}, signing off (until snacks).`,
    `That’s the update from ${petName}.`,
  ])

  return `${hook} ${traitLines.join(' ')} ${closer}`
}

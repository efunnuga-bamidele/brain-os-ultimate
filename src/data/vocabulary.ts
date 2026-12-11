export type WordEntry = {
  word: string
  pos: string
  definition: string
  example: string
  synonyms: string[]
  antonyms: string[]
  root: string
  prefix: string
  suffix: string
  etymology: string
  frequency: 'Core' | 'Academic' | 'Advanced'
  difficulty: number
  category: string
}

export const vocabularySeed: WordEntry[] = [
  {
    word: 'aberration',
    pos: 'noun',
    definition: 'A departure from what is normal, expected, or typical.',
    example: 'The sudden decline was treated as an aberration rather than a long-term trend.',
    synonyms: ['anomaly', 'deviation', 'irregularity'],
    antonyms: ['standard', 'norm'],
    root: 'errare: to wander',
    prefix: 'ab-: away from',
    suffix: '-tion: state or action',
    etymology: 'Latin aberrare, meaning to wander away.',
    frequency: 'Academic',
    difficulty: 78,
    category: 'Research',
  },
  {
    word: 'meticulous',
    pos: 'adjective',
    definition: 'Showing extreme care and precision.',
    example: 'Her meticulous notes made the research audit straightforward.',
    synonyms: ['careful', 'precise', 'thorough'],
    antonyms: ['careless', 'sloppy'],
    root: 'metus: fear or caution',
    prefix: 'none',
    suffix: '-ous: full of',
    etymology: 'From Latin meticulosus, originally fearful, later careful.',
    frequency: 'Core',
    difficulty: 52,
    category: 'Academic',
  },
  {
    word: 'synthesize',
    pos: 'verb',
    definition: 'To combine parts into a coherent whole.',
    example: 'The essay must synthesize evidence from multiple disciplines.',
    synonyms: ['combine', 'integrate', 'merge'],
    antonyms: ['separate', 'fragment'],
    root: 'tithenai: to place',
    prefix: 'syn-: together',
    suffix: '-ize: to make',
    etymology: 'Greek synthesis, a placing together.',
    frequency: 'Academic',
    difficulty: 67,
    category: 'Writing',
  },
  {
    word: 'resilient',
    pos: 'adjective',
    definition: 'Able to recover quickly after difficulty or stress.',
    example: 'A resilient learning system adapts when the user struggles.',
    synonyms: ['adaptable', 'robust', 'elastic'],
    antonyms: ['fragile', 'rigid'],
    root: 'salire: to leap',
    prefix: 're-: back',
    suffix: '-ent: having quality',
    etymology: 'Latin resilire, to leap back.',
    frequency: 'Core',
    difficulty: 44,
    category: 'Psychology',
  },
  {
    word: 'inference',
    pos: 'noun',
    definition: 'A conclusion reached from evidence and reasoning.',
    example: 'The reader made an inference from the author’s choice of evidence.',
    synonyms: ['deduction', 'conclusion', 'interpretation'],
    antonyms: ['fact', 'premise'],
    root: 'ferre: to carry',
    prefix: 'in-: into',
    suffix: '-ence: state',
    etymology: 'Latin inferre, to bring in or conclude.',
    frequency: 'Academic',
    difficulty: 58,
    category: 'Reasoning',
  },
  {
    word: 'ephemeral',
    pos: 'adjective',
    definition: 'Lasting for a very short time.',
    example: 'The app distinguishes durable mastery from ephemeral familiarity.',
    synonyms: ['brief', 'fleeting', 'transient'],
    antonyms: ['lasting', 'permanent'],
    root: 'hemera: day',
    prefix: 'epi-: on',
    suffix: '-al: relating to',
    etymology: 'Greek ephemeros, lasting only one day.',
    frequency: 'Advanced',
    difficulty: 82,
    category: 'Literature',
  },
]

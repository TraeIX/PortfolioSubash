/**
 * Blog content — the editorial design journal.
 *
 * Everything the blog renders derives from these arrays. To add an article,
 * append an object to `articles` (slug must be unique, date as ISO `YYYY-MM-DD`
 * so sorting works). Pagination, categories, reading time and the "next article"
 * link are all computed from this data — no other file needs editing.
 */

export type Category = 'DESIGN' | 'DEVELOPMENT' | 'SYSTEMS' | 'NOTES';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string; source?: string }
  | { type: 'code'; lang?: string; code: string }
  | { type: 'image'; src: string; alt: string; caption?: string };

export interface ArticleSection {
  heading: string;
  blocks: Block[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  /** ISO date `YYYY-MM-DD` — newer articles sort first. */
  date: string;
  /** Estimated reading time in minutes. */
  minutes: number;
  author: string;
  tags: string[];
  featured?: boolean;
  sections: ArticleSection[];
  /** Optional editorial image shown after the first section. */
  image?: { src: string; alt: string; caption?: string };
}

export const BLOG_CATEGORIES: readonly (Category | 'ALL')[] = [
  'ALL',
  'DESIGN',
  'DEVELOPMENT',
  'SYSTEMS',
  'NOTES',
];

/* Small constructors so article bodies stay readable. */
const p = (text: string): Block => ({ type: 'p', text });
const q = (text: string, source?: string): Block => ({ type: 'quote', text, source });
const code = (lang: string | undefined, c: string): Block => ({ type: 'code', lang, code: c });

export const articles: Article[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: 'the-interface-is-the-system',
    title: 'The interface is the system',
    excerpt:
      'Why typography, spacing and hierarchy matter more than decoration.',
    category: 'DESIGN',
    date: '2026-08-12',
    minutes: 8,
    author: 'Subash Chaudhary',
    tags: ['DESIGN', 'INTERFACES', 'SYSTEMS'],
    featured: true,
    image: {
      src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200',
      alt: 'A code editor open on a laptop, showing clean interface code',
      caption: 'The interface is the system.',
    },
    sections: [
      {
        heading: 'The problem',
        blocks: [
          p(
            'Every interface is a claim about how a system should behave. The buttons you place, the text you size, the space you leave empty — each is a small decision about what deserves attention and what can wait. When those decisions are made one at a time, in isolation, the result feels like a collection of features rather than a product.',
          ),
          p(
            'The best interfaces do not look decorated. They look inevitable, as if the screen could not have been arranged any other way. That feeling is not luck. It is the output of a system.',
          ),
        ],
      },
      {
        heading: 'Interfaces are systems',
        blocks: [
          p(
            'A type scale, a spacing grid, a set of interaction states — these are not assets to be applied at the end of a project. They are the grammar of the interface. Every screen is a sentence written in that grammar, and like sentences, screens only read clearly when the rules are consistent.',
          ),
          p(
            'When the grammar is missing, each screen improvises. Labels sit at different sizes, buttons use different radii, spacing is tuned "by eye" until nothing aligns. Users do not always name the problem, but they feel it: a subtle unease, a sense that the product is less trustworthy than it should be.',
          ),
        ],
      },
      {
        heading: 'Where decoration fits',
        blocks: [
          p(
            'Decoration is not the enemy. The enemy is decoration that has to do the work of structure. A gradient used to separate content is a symptom — the separation should come from hierarchy, space and rhythm. Once the system is doing that work, the small amount of decoration you keep can be confident, because nothing depends on it.',
          ),
          q('Good design makes the important visible.', '— often attributed to the Ulm school'),
        ],
      },
      {
        heading: 'The cost of decoration',
        blocks: [
          p(
            'Every decorative element has a hidden tax. It must be maintained, matched, and kept consistent. It competes with the content for the user\u2019s attention. And it ages — a style that felt fresh at launch reads as dated within a year, dragging the product with it.',
          ),
          p(
            'A system, by contrast, compounds. Type, space and hierarchy built on consistent rules make every future screen easier, not harder. That is the real argument for restraint: not aesthetics, but leverage.',
          ),
        ],
      },
      {
        heading: 'Conclusion',
        blocks: [
          p(
            'Treat the interface as the system, and decoration becomes what it should be: a small, deliberate addition on top of a structure that already works. Build the grammar first. The screens will follow.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'designing-for-clarity',
    title: 'Designing for clarity',
    excerpt: 'Why good interfaces feel obvious — and how to make yours that way.',
    category: 'DESIGN',
    date: '2026-07-28',
    minutes: 7,
    author: 'Subash Chaudhary',
    tags: ['DESIGN', 'CLARITY', 'INTERFACES'],
    image: {
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200',
      alt: 'A laptop displaying a simple, uncluttered application screen',
      caption: 'Clarity is organised complexity.',
    },
    sections: [
      {
        heading: 'Obvious is a design goal',
        blocks: [
          p(
            'We praise interfaces for being "intuitive", but intuition is mostly familiarity and pattern. A screen feels obvious when its structure matches what the user already knows about the world: things that look pressable can be pressed, related items sit near each other, the primary action is the most visible one.',
          ),
          p(
            'Clarity is not the absence of complexity. It is complexity that has been organised so the user never has to think about the organising.',
          ),
        ],
      },
      {
        heading: 'One job per screen',
        blocks: [
          p(
            'Screens that try to do everything teach the user nothing. When a page has five primary actions, it effectively has none. Deciding what the user should do next is a design decision, not an afterthought — and it is usually the difference between a tool and a maze.',
          ),
        ],
      },
      {
        heading: 'Name things plainly',
        blocks: [
          p(
            'The fastest way to make an interface unclear is to name things cleverly. "Workspace" beats "Launchpad Pro", "Settings" beats "Preferences Hub". Clear naming is a form of respect: it assumes the user has better things to do than decode your vocabulary.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'building-digital-systems',
    title: 'Building digital systems',
    excerpt: 'Software is never a single feature — it is a set of connected parts.',
    category: 'SYSTEMS',
    date: '2026-07-14',
    minutes: 9,
    author: 'Subash Chaudhary',
    tags: ['SYSTEMS', 'ARCHITECTURE', 'DEVELOPMENT'],
    image: {
      src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
      alt: 'Close-up of a processor chip on a green circuit board',
      caption: 'Systems are built from connected parts.',
    },
    sections: [
      {
        heading: 'The whole is the product',
        blocks: [
          p(
            'A feature is easy to love. It is concrete, demos well, and ships. But users do not experience features one at a time — they experience the whole system: how the pieces interact, how failure behaves, how the parts share state. A product made of ten great features can still be a bad product if those features argue with each other.',
          ),
        ],
      },
      {
        heading: 'Interfaces between parts',
        blocks: [
          p(
            'The most important code in a system is often the code you cannot see: the contract between one module and the next. Clear boundaries mean each part can change without breaking its neighbours. Fuzzy boundaries mean every change is a negotiation.',
          ),
          code('ts', `// A clear boundary — the module exposes a small, stable surface\n\nexport interface TicketStore {\n  list(): Promise<Ticket[]>;\n  get(id: string): Promise<Ticket | undefined>;\n  update(id: string, patch: Partial<Ticket>): Promise<Ticket>;\n}`),
          p(
            'Notice what is absent: no knowledge of the UI, no database calls leaking out, no shared globals. The rest of the application talks to this surface and nothing else.',
          ),
        ],
      },
      {
        heading: 'Failure is part of the design',
        blocks: [
          p(
            'Systems fail. The design question is not whether a component will fail but how the rest of the system behaves when it does. A system that degrades gracefully — showing a clear message, preserving the user\u2019s work, retrying where it is safe — feels more reliable than one that never fails but handles failure badly.',
          ),
        ],
      },
      {
        heading: 'Small and composable',
        blocks: [
          p(
            'The most maintainable systems are built from small, composable parts with narrow jobs. Small parts are easy to reason about, easy to test, and easy to replace. The discipline is in resisting the urge to grow them.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'less-but-better',
    title: 'Less, but better',
    excerpt: 'Dieter Rams\u2019 principle is a practical guide for digital work.',
    category: 'DESIGN',
    date: '2026-06-30',
    minutes: 6,
    author: 'Subash Chaudhary',
    tags: ['DESIGN', 'MINIMALISM', 'PRODUCT'],
    image: {
      src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
      alt: 'A bright, mostly empty room with a single chair and desk',
      caption: 'What remains gets the attention.',
    },
    sections: [
      {
        heading: 'The principle',
        blocks: [
          p(
            '"Less, but better" is often misread as "less is better". The emphasis is on the second half. Fewer features, but each one excellent. Fewer screens, but each one clear. The point is not austerity for its own sake — it is focus.',
          ),
        ],
      },
      {
        heading: 'What subtraction reveals',
        blocks: [
          p(
            'When you remove a feature, the remaining ones finally get the attention they deserved. A settings page with three clear options is more usable than one with thirty options and a search box. Subtraction is not the end of design; it is often the beginning of the real work.',
          ),
        ],
      },
      {
        heading: 'The hard part',
        blocks: [
          p(
            'Saying no is easy when the request is bad and hard when the request is good. The discipline of "less, but better" is mostly the discipline of saying no to good ideas that do not fit. Every product has a centre of gravity; the work is keeping it in one place.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'why-typography-matters',
    title: 'Why typography matters',
    excerpt: 'Type carries more of the interface than any other single element.',
    category: 'DESIGN',
    date: '2026-06-16',
    minutes: 8,
    author: 'Subash Chaudhary',
    tags: ['TYPOGRAPHY', 'DESIGN', 'READABILITY'],
    image: {
      src: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=1200',
      alt: 'Wooden letterpress type blocks arranged in rows',
      caption: 'Type is what language looks like.',
    },
    sections: [
      {
        heading: 'Type is the interface',
        blocks: [
          p(
            'Most of what a user reads on a screen is text. Headings, labels, values, errors, help — text is the interface, and typography is how we shape it. A type system that works quietly — consistent sizes, clear hierarchy, comfortable measure — does more for perceived quality than any visual effect.',
          ),
        ],
      },
      {
        heading: 'Hierarchy without shouting',
        blocks: [
          p(
            'Good hierarchy comes from contrast in weight, size and spacing, applied deliberately. Two sizes of text can express more than ten sizes applied randomly. The reader should never have to ask "is this important?" — the type should answer before the question forms.',
          ),
        ],
      },
      {
        heading: 'Measure and rhythm',
        blocks: [
          p(
            'A comfortable line length — roughly 60 to 75 characters — keeps long text readable. Consistent line-height and paragraph spacing give the page a rhythm the eye can follow. These are unglamorous details, and they are exactly the details users notice as a feeling of "effortlessness".',
          ),
          q('Typography is what language looks like.', '— Ellen Lupton'),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'designing-with-constraints',
    title: 'Designing with constraints',
    excerpt: 'Limits are not obstacles. They are the frame that makes work possible.',
    category: 'DESIGN',
    date: '2026-06-02',
    minutes: 7,
    author: 'Subash Chaudhary',
    tags: ['DESIGN', 'CONSTRAINTS', 'CREATIVE WORK'],
    image: {
      src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
      alt: 'Architectural blueprint drawings spread on a desk',
      caption: 'The frame makes the work possible.',
    },
    sections: [
      {
        heading: 'The blank page is the hard part',
        blocks: [
          p(
            'Given infinite options, most design stalls. Constraints — a grid, a deadline, a budget, a set of tools — narrow the space of possibilities until decisions become possible. The sonnet is not a limitation on poetry; it is what lets poetry be written at all.',
          ),
        ],
      },
      {
        heading: 'Constraints you choose',
        blocks: [
          p(
            'Some constraints arrive from outside: the platform, the timeline, the existing codebase. The best teams add their own. A fixed type scale. A two-colour palette. "No new dependencies this quarter." Self-imposed limits force creativity into the places that matter.',
          ),
        ],
      },
      {
        heading: 'When constraints become excuses',
        blocks: [
          p(
            'Constraints justify decisions; they can also hide indecision. "The framework forced me" is sometimes true and sometimes a shield. The test: would you still make the same choice if the constraint disappeared? If yes, the constraint was doing its job.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'small-systems-better-products',
    title: 'Small systems, better products',
    excerpt: 'Why the most durable products are built from modest, focused parts.',
    category: 'SYSTEMS',
    date: '2026-05-19',
    minutes: 8,
    author: 'Subash Chaudhary',
    tags: ['SYSTEMS', 'ARCHITECTURE', 'PRODUCT'],
    image: {
      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
      alt: 'A laptop showing a focused analytics dashboard',
      caption: 'Small parts, clear interfaces.',
    },
    sections: [
      {
        heading: 'Size is a liability',
        blocks: [
          p(
            'Every line of code, every feature, every abstraction carries a maintenance cost that compounds. Large systems are not just harder to change — they are harder to understand, which means every future change is riskier. The most expensive bug is the one in the part of the system nobody fully understands.',
          ),
        ],
      },
      {
        heading: 'The smallest thing that works',
        blocks: [
          p(
            'Start with the smallest thing that solves the problem, then resist growth until the product demands it. "We might need this later" is the most expensive sentence in software. Later is where requirements change, and the code you wrote for a future that never arrived is now dead weight.',
          ),
        ],
      },
      {
        heading: 'Composition over growth',
        blocks: [
          p(
            'When a small system needs to do more, the answer is usually another small system that composes with the first — not a bigger version of it. Small parts connected by clear interfaces stay understandable as they scale. Big parts stop being understandable almost immediately.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'the-cost-of-unnecessary-complexity',
    title: 'The cost of unnecessary complexity',
    excerpt: 'Complexity is borrowed from the future — and the interest is brutal.',
    category: 'SYSTEMS',
    date: '2026-05-05',
    minutes: 9,
    author: 'Subash Chaudhary',
    tags: ['SYSTEMS', 'SIMPLICITY', 'MAINTENANCE'],
    image: {
      src: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=1200',
      alt: 'A dark terminal window full of command output',
      caption: 'Complexity compounds.',
    },
    sections: [
      {
        heading: 'Complexity is a loan',
        blocks: [
          p(
            'Every time you add a layer of indirection, a configuration option, a clever abstraction, you borrow from the future. The loan is repaid by every developer who has to understand the system, every bug that is harder to trace, every onboarding that takes a week longer than it should.',
          ),
        ],
      },
      {
        heading: 'The interest rate is high',
        blocks: [
          p(
            'Unnecessary complexity does not age well. It grows: each new feature must be threaded through the layers, each fix must account for the options nobody uses. The system becomes a museum of past decisions, and the team spends its time maintaining the museum instead of building the product.',
          ),
        ],
      },
      {
        heading: 'Simple is not easy',
        blocks: [
          p(
            'Simplicity is an achievement, not a starting point. It takes more work to write the clear version than the clever one. But the clear version keeps paying you back, while the clever one keeps charging you — forever.',
          ),
          q('Everything should be made as simple as possible, but not simpler.', '— attributed to Albert Einstein'),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'making-technology-understandable',
    title: 'Making technology understandable',
    excerpt: 'The job of a builder is not just to build — it is to be understood.',
    category: 'NOTES',
    date: '2026-04-21',
    minutes: 7,
    author: 'Subash Chaudhary',
    tags: ['NOTES', 'COMMUNICATION', 'TECHNOLOGY'],
    image: {
      src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200',
      alt: 'Two people in conversation at a table',
      caption: 'The gap between builder and user.',
    },
    sections: [
      {
        heading: 'The gap between builder and user',
        blocks: [
          p(
            'People who build technology live inside its assumptions. We know why the button is where it is, why the error message means what it means, why the system needs that step. Users have none of that context. The gap between what we know and what they know is where most frustration lives.',
          ),
        ],
      },
      {
        heading: 'Translation is a skill',
        blocks: [
          p(
            'Explaining a system simply is not dumbing it down. It is translating — keeping the truth while removing the jargon. The developer who can explain an architecture to a non-technical client, or a recovery step to a stressed user, is doing design work whether or not they call it that.',
          ),
        ],
      },
      {
        heading: 'Design the words too',
        blocks: [
          p(
            'Error messages, empty states, confirmation dialogs — these are the moments the system talks to the user. Writing them plainly, with the cause and the next step, turns a failure into an instruction. Technology becomes understandable one honest sentence at a time.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'notes-from-building',
    title: 'Notes from building',
    excerpt: 'Field notes from shipping a portfolio, a dashboard and a few mistakes.',
    category: 'NOTES',
    date: '2026-04-07',
    minutes: 6,
    author: 'Subash Chaudhary',
    tags: ['NOTES', 'BUILDING', 'PROCESS'],
    image: {
      src: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1200',
      alt: 'An open notebook with handwritten notes on a desk',
      caption: 'Keep the receipts.',
    },
    sections: [
      {
        heading: 'Ship the small thing',
        blocks: [
          p(
            'Every project I finish started smaller than I wanted and ended better than I expected. The features I cut were the ones I was least sure about. Shipping a small, finished thing teaches more than holding a large, unfinished one.',
          ),
        ],
      },
      {
        heading: 'The design review you do alone',
        blocks: [
          p(
            'Read your own work as a stranger. Click everything. Break the layout. The bugs you catch before showing anyone are the cheapest bugs you will ever fix. This is not polish — it is respect for the person who will use what you made.',
          ),
        ],
      },
      {
        heading: 'Keep the receipts',
        blocks: [
          p(
            'Write down what you learned while building. Six months later those notes are worth more than the code. This blog is partly that: a way of keeping receipts.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'the-quiet-power-of-whitespace',
    title: 'The quiet power of whitespace',
    excerpt: 'Empty space is not nothing. It is the most expensive thing you can give a design.',
    category: 'DESIGN',
    date: '2026-03-24',
    minutes: 8,
    author: 'Subash Chaudhary',
    tags: ['DESIGN', 'WHITESPACE', 'LAYOUT'],
    image: {
      src: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200',
      alt: 'A clean desk with a notebook and a cup of coffee, photographed from above',
      caption: 'Space is not empty. It is the frame.',
    },
    sections: [
      {
        heading: 'Space communicates hierarchy',
        blocks: [
          p(
            'The space around an element tells you how important it is. A heading with generous space above it reads as a new chapter; the same heading crowded against the previous section reads as an interruption. Whitespace is how layout speaks without words.',
          ),
        ],
      },
      {
        heading: 'Crowding is a form of noise',
        blocks: [
          p(
            'When everything is close together, everything competes. The eye cannot rest, so nothing registers. Generous spacing gives each element room to be seen — which paradoxically makes the page feel fuller, not emptier, because what remains is actually noticed.',
          ),
        ],
      },
      {
        heading: 'The cost of whitespace',
        blocks: [
          p(
            'Whitespace costs screen space, and screens are where features live. That is exactly why it is a design decision rather than a default. When you choose to let content breathe, you are choosing which content deserves the user\u2019s attention. Spend it like budget, not like air.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'reading-patterns-in-interfaces',
    title: 'Reading patterns in interfaces',
    excerpt: 'People do not read screens. They scan them — and you can design for that.',
    category: 'NOTES',
    date: '2026-03-10',
    minutes: 6,
    author: 'Subash Chaudhary',
    tags: ['NOTES', 'UX', 'READING'],
    image: {
      src: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=1200',
      alt: 'An open book resting on a wooden table',
      caption: 'People scan before they read.',
    },
    sections: [
      {
        heading: 'Scanning is the default',
        blocks: [
          p(
            'Users rarely read an interface top to bottom. They scan for the thing they need: the price, the button, the error. Designing for scanning means making the answer findable — prominent where it matters, consistent in its position, plain in its wording.',
          ),
        ],
      },
      {
        heading: 'Structure beats style',
        blocks: [
          p(
            'A scanner works by structure: headings, lists, labels, position. Two paragraphs of identical grey text, however well styled, are invisible to a scanner. Break content into labelled, ordered pieces and the scan becomes a search instead of a hunt.',
          ),
        ],
      },
      {
        heading: 'Write for the skim',
        blocks: [
          p(
            'Put the conclusion first. Lead with the action. Write labels that would survive being read alone. If a paragraph can be cut without losing meaning, it was decoration pretending to be information.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'systems-thinking-for-developers',
    title: 'Systems thinking for developers',
    excerpt: 'Code is written in an editor and lives in a system. Think in systems.',
    category: 'SYSTEMS',
    date: '2026-02-24',
    minutes: 10,
    author: 'Subash Chaudhary',
    tags: ['SYSTEMS', 'DEVELOPMENT', 'ARCHITECTURE'],
    image: {
      src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
      alt: 'Rows of server racks in a data centre',
      caption: 'Think in systems.',
    },
    sections: [
      {
        heading: 'Beyond the function',
        blocks: [
          p(
            'Junior work is written at the level of the function: does this code do what I intended? Senior work is written at the level of the system: does this change make the whole product easier or harder to reason about? The same change can score differently at the two levels.',
          ),
        ],
      },
      {
        heading: 'Feedback loops',
        blocks: [
          p(
            'Every system contains loops: deploy and observe, build and review, user action and system response. Slow loops hide problems; fast loops surface them. The teams that improve fastest are the ones that shorten their loops — not the ones that write more code.',
          ),
        ],
      },
      {
        heading: 'State is the hard part',
        blocks: [
          p(
            'Most system bugs are state bugs: data that is in an impossible combination, a component that was not told about a change, a cache that disagrees with its source. Designing state deliberately — where it lives, how it changes, who may read it — removes an entire class of problems before they exist.',
          ),
        ],
      },
      {
        heading: 'Read the whole room',
        blocks: [
          p(
            'The codebase, the team, the users, the business — a developer who only reads code is missing most of the system. Understanding why a feature exists changes how you build it. Understanding how it will be maintained changes how you write it.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'the-api-is-a-user-interface',
    title: 'The API is a user interface',
    excerpt: 'The people calling your API are users. Design for them like any other.',
    category: 'DEVELOPMENT',
    date: '2026-02-10',
    minutes: 9,
    author: 'Subash Chaudhary',
    tags: ['DEVELOPMENT', 'API', 'UX'],
    image: {
      src: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1200',
      alt: 'A glowing circuit board with intricate traces',
      caption: 'Every API is a user interface.',
    },
    sections: [
      {
        heading: 'An interface in the literal sense',
        blocks: [
          p(
            'An API is a user interface for developers. It has the same design goals as any interface: discoverable, consistent, forgiving of mistakes. The difference is that its users write code against it — and code is brutally literal about inconsistency.',
          ),
        ],
      },
      {
        heading: 'Consistency is the contract',
        blocks: [
          p(
            'Name things the same way every time. Return the same shapes for the same kinds of operations. Do not make one endpoint return an array and a sibling return an object. Every inconsistency is a special case that every consumer must encode, forever.',
          ),
          code('ts', `// Consistent: the same operation returns the same shape\nGET /tickets     -> { items: Ticket[], total: number }\nGET /tickets/:id -> { item: Ticket }`),
        ],
      },
      {
        heading: 'Errors are documentation',
        blocks: [
          p(
            'A good error message tells the caller what went wrong and how to fix it. An API that returns "400 Bad Request" without detail makes the user guess. Error responses are the most-read documentation your API will ever have — write them like it.',
          ),
        ],
      },
      {
        heading: 'Version like you mean it',
        blocks: [
          p(
            'Breaking changes are inevitable; breaking your users silently is not. Version explicitly, deprecate with a path forward, and treat your changelog as a user-facing document. The API you design today will be maintained by someone who never met you — leave them a map.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'writing-code-that-reads-well',
    title: 'Writing code that reads well',
    excerpt: 'Code is read far more often than it is written. Write for the reader.',
    category: 'DEVELOPMENT',
    date: '2026-01-27',
    minutes: 8,
    author: 'Subash Chaudhary',
    tags: ['DEVELOPMENT', 'READABILITY', 'CRAFT'],
    image: {
      src: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&q=80&w=1200',
      alt: 'Readable source code on a screen',
      caption: 'Write for the reader.',
    },
    sections: [
      {
        heading: 'The reader is the customer',
        blocks: [
          p(
            'Your code will be read by someone — your future self, a teammate, a maintainer you will never meet. Every minute spent writing is spent by many more minutes of reading later. Code that is easy to read is cheaper than code that is easy to write.',
          ),
        ],
      },
      {
        heading: 'Names are the first documentation',
        blocks: [
          p(
            'A good name makes a comment unnecessary. A bad name makes every comment a repair job. Name things for what they mean in the domain, not for what they are in the language: a variable called `dueDate` explains more than one called `d`.',
          ),
          code('ts', `// Reads like a sentence\nconst canRefund = order.status === 'PAID' && !order.shipped;\n\nif (canRefund) {\n  refund(order);\n}`),
        ],
      },
      {
        heading: 'Structure for the eye',
        blocks: [
          p(
            'Long functions hide their shape. Extract the steps, return early, keep related lines together. The goal is code that can be read top to bottom like a short paragraph — with a topic sentence, a body, and a conclusion.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'on-deadlines-and-scope',
    title: 'On deadlines and scope',
    excerpt: 'A deadline is not an enemy of quality. It is a constraint that clarifies it.',
    category: 'NOTES',
    date: '2026-01-13',
    minutes: 6,
    author: 'Subash Chaudhary',
    tags: ['NOTES', 'PROCESS', 'SCOPE'],
    image: {
      src: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&q=80&w=1200',
      alt: 'A pocket watch lying beside a desk calendar',
      caption: 'The deadline is information.',
    },
    sections: [
      {
        heading: 'The deadline is information',
        blocks: [
          p(
            'A deadline tells you what the work really is. Given six months, a project can absorb six months of scope. Given two weeks, the same project reveals what actually matters. Deadlines do not create pressure; they make existing priorities visible.',
          ),
        ],
      },
      {
        heading: 'Cut early, cut loudly',
        blocks: [
          p(
            'The worst time to discover that something cannot ship is at the end. Cut scope early, tell everyone what was cut and why, and protect what remains. A smaller thing that ships is better than a larger thing that stalls — and it usually becomes the larger thing anyway, once it is real.',
          ),
        ],
      },
      {
        heading: 'Quality is a scope decision',
        blocks: [
          p(
            'There is no such thing as "quality" in the abstract. There is quality in relation to what the product must do. Deciding where quality matters — and where good enough is genuinely good enough — is one of the most honest conversations a team can have.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'grids-are-agreements',
    title: 'Grids are agreements',
    excerpt: 'A grid is not a cage. It is a promise that every screen will be consistent.',
    category: 'DESIGN',
    date: '2025-12-30',
    minutes: 7,
    author: 'Subash Chaudhary',
    tags: ['DESIGN', 'GRID', 'LAYOUT'],
    image: {
      src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200',
      alt: 'A designer\u2019s desk with printed layout grids and notes',
      caption: 'The grid is the agreement the whole page keeps.',
    },
    sections: [
      {
        heading: 'Alignment is a promise',
        blocks: [
          p(
            'When every element on a page lines up to a shared structure, the page reads as one designed thing rather than a stack of separate choices. Alignment is the cheapest way to communicate intention — and the fastest to notice when it breaks.',
          ),
        ],
      },
      {
        heading: 'The grid as a system',
        blocks: [
          p(
            'A 12-column grid is not twelve boxes; it is a vocabulary of widths. Two columns for a label, six for a statement, four for a sidebar — these combinations give a layout rhythm while leaving room for surprise. The grid does not flatten a design; it gives the interesting choices something to contrast against.',
          ),
        ],
      },
      {
        heading: 'Break it on purpose',
        blocks: [
          p(
            'Breaking the grid only means something if the grid exists. An element that steps outside the column rhythm draws the eye precisely because everything else kept the promise. Use the break like an emphasis — once, deliberately, never by accident.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'the-state-of-a-system',
    title: 'The state of a system',
    excerpt: 'The most important thing to know about software is the shape of its state.',
    category: 'SYSTEMS',
    date: '2025-12-16',
    minutes: 8,
    author: 'Subash Chaudhary',
    tags: ['SYSTEMS', 'STATE', 'DEVELOPMENT'],
    image: {
      src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
      alt: 'A glowing globe of networked connections',
      caption: 'State is the product.',
    },
    sections: [
      {
        heading: 'State is the product',
        blocks: [
          p(
            'A todo app is a list; a bank is a ledger; a game is a world. Whatever the domain, the product is ultimately its state — what is true, for whom, right now. Everything else — the interface, the API, the infrastructure — exists to read and change that state safely.',
          ),
        ],
      },
      {
        heading: 'Make invalid states unrepresentable',
        blocks: [
          p(
            'Most bugs are not wrong logic; they are states that should never exist. An order that is both "pending" and "shipped". A user who is both logged in and anonymous. Design state so the impossible is unrepresentable — by types, by schema, by construction — and a whole class of bugs disappears.',
          ),
        ],
      },
      {
        heading: 'One source of truth',
        blocks: [
          p(
            'Every piece of truth should live in exactly one place, with everything else deriving from it. Duplicated state is a disagreement waiting to happen: two copies, both correct at different times, neither trustworthy. The system that has one source of truth is the system that can be reasoned about.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'talking-to-users-early',
    title: 'Talking to users early',
    excerpt: 'The cheapest research is the conversation you have before you build.',
    category: 'NOTES',
    date: '2025-12-02',
    minutes: 6,
    author: 'Subash Chaudhary',
    tags: ['NOTES', 'RESEARCH', 'PRODUCT'],
    image: {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200',
      alt: 'A team writing sticky notes on a wall',
      caption: 'Five conversations beat one survey.',
    },
    sections: [
      {
        heading: 'Before the prototype',
        blocks: [
          p(
            'Every feature is a guess about what someone needs. The guess gets cheaper to test the earlier you test it. A conversation before building can save a month of building the wrong thing — the highest-leverage activity in software is listening, and it costs almost nothing.',
          ),
        ],
      },
      {
        heading: 'Ask about the job, not the widget',
        blocks: [
          p(
            'Users describe solutions; they rarely describe needs well. "I want a bigger button" is a solution. The need is "this action is hard to find". Ask what they are trying to accomplish, what they tried, what failed. The problem statement is the design brief.',
          ),
        ],
      },
      {
        heading: 'Five conversations beat one survey',
        blocks: [
          p(
            'A survey gives you distribution; a conversation gives you understanding. Five real conversations reveal the shape of the problem, the vocabulary of the users, and the parts of the system that surprise people. Then the survey — if you still need it — asks the right questions.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'testing-what-you-ship',
    title: 'Testing what you ship',
    excerpt: 'Testing is not a phase. It is the discipline of knowing what you built.',
    category: 'DEVELOPMENT',
    date: '2025-11-18',
    minutes: 7,
    author: 'Subash Chaudhary',
    tags: ['DEVELOPMENT', 'TESTING', 'QUALITY'],
    image: {
      src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200',
      alt: 'A checklist written on a notepad',
      caption: 'Testing is a discipline.',
    },
    sections: [
      {
        heading: 'The test is a reader',
        blocks: [
          p(
            'A good test does two jobs: it checks behaviour, and it documents intent. A test that says "when the order is paid, the invoice is created" tells a future reader what the system is supposed to do. The test suite is the executable spec.',
          ),
        ],
      },
      {
        heading: 'Test the contract, not the implementation',
        blocks: [
          p(
            'Tests that reach into internals break whenever the internals change — which is exactly when they should be reassuring you. Test the behaviour at the boundary: what goes in, what comes out, what is observable. That is the contract users and teammates actually rely on.',
          ),
        ],
      },
      {
        heading: 'The boring tests matter most',
        blocks: [
          p(
            'The impressive tests are the tricky edge cases. The valuable tests are the boring ones — the happy path, the empty state, the form that submits. Boring tests catch the regressions that impressive tests never think to check. Coverage is a habit before it is a number.',
          ),
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'iterating-in-public',
    title: 'Iterating in public',
    excerpt: 'Publishing work-in-progress is uncomfortable. It is also how work improves.',
    category: 'NOTES',
    date: '2025-11-04',
    minutes: 6,
    author: 'Subash Chaudhary',
    tags: ['NOTES', 'LEARNING', 'SHIPPING'],
    image: {
      src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200',
      alt: 'Hands writing in a notebook at a desk',
      caption: 'Build the loop, not the audience.',
    },
    sections: [
      {
        heading: 'Done is a moving target',
        blocks: [
          p(
            'Work that waits to be perfect never ships, and work that never ships teaches nothing. Publishing something imperfect — a draft, a prototype, a first version — turns a private loop into a public one. The feedback arrives, and the work gets better than it could have on its own.',
          ),
        ],
      },
      {
        heading: 'The discomfort is the signal',
        blocks: [
          p(
            'If publishing feels slightly embarrassing, you are publishing at the right time. The version that feels safe to show is usually the version you have already outgrown. Show the version that is honest about where it is.',
          ),
        ],
      },
      {
        heading: 'Build the habit, not the audience',
        blocks: [
          p(
            'The audience is not the point. The point is the loop: make, publish, learn, repeat. The work compounds — each iteration is informed by the last one, and the last one is informed by the world. That is the whole argument for writing this blog.',
          ),
        ],
      },
    ],
  },
];

/** Articles ordered newest first. */
export function getAllArticles(): Article[] {
  return [...articles].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** The single featured article, if any. */
export function getFeaturedArticle(): Article | undefined {
  return articles.find((a) => a.featured);
}

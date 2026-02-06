export type BudgetLevel = 'Free' | 'Small Spend' | 'Expensive'
export type Vibe = 'Cozy' | 'Playful' | 'Adventurous' | 'Romantic'

export interface DateIdea {
  activity: string
  suggestedPlace: string
  bondingPrompt: string
  vibe: Vibe
  duration: '30-60 min' | '1-2 hours' | '2-4 hours' | 'Half day'
  funTwist: string
  rainPlan: string
  soundtrack: string
}

export const vibes: Vibe[] = ['Cozy', 'Playful', 'Adventurous', 'Romantic']

export const dateIdeas: Record<BudgetLevel, DateIdea[]> = {
  Free: [
    {
      activity: 'Walk in the Park',
      suggestedPlace: 'Any local park',
      bondingPrompt: 'What made you smile recently?',
      vibe: 'Adventurous',
      duration: '1-2 hours',
      funTwist: 'Walk without phones and take turns narrating the world like a nature doc.',
      rainPlan: 'Do a slow lap at a local indoor mall or greenhouse.',
      soundtrack: 'Chill acoustic playlist',
    },
    {
      activity: 'Watch the Sunset',
      suggestedPlace: 'Anywhere with a good view',
      bondingPrompt: 'What are you grateful for today?',
      vibe: 'Romantic',
      duration: '30-60 min',
      funTwist: 'Each pick a cloud and name it after a memory.',
      rainPlan: 'Play sunset videos and make mocktail spritzes at home.',
      soundtrack: 'Soft indie pop',
    },
    {
      activity: 'Stay in for Cozy Night',
      suggestedPlace: 'Your living room',
      bondingPrompt: 'What\'s your favorite memory of us?',
      vibe: 'Cozy',
      duration: '2-4 hours',
      funTwist: 'Build a pillow fort and do a movie swap where you pick for each other.',
      rainPlan: 'Already indoors. Add candles and a snack board.',
      soundtrack: 'Lo-fi chill beats',
    },
    {
      activity: 'Get Coffee Together',
      suggestedPlace: 'Your favorite café',
      bondingPrompt: 'What\'s something fun we could try?',
      vibe: 'Playful',
      duration: '30-60 min',
      funTwist: 'Order a drink the other person chooses for you.',
      rainPlan: 'Take it to-go and do a mini taste test in the car.',
      soundtrack: 'Upbeat cafe jazz',
    },
    {
      activity: 'Cook Dinner at Home',
      suggestedPlace: 'Your kitchen',
      bondingPrompt: 'What do you love most about today?',
      vibe: 'Cozy',
      duration: '2-4 hours',
      funTwist: 'Try a 3-ingredient challenge and rate each dish.',
      rainPlan: 'Already indoors. Make dessert together.',
      soundtrack: 'Italian bistro playlist',
    },
    {
      activity: 'Watch a Movie',
      suggestedPlace: 'On the couch at home',
      bondingPrompt: 'What made you laugh lately?',
      vibe: 'Cozy',
      duration: '2-4 hours',
      funTwist: 'Pause once mid-movie and each guess the ending.',
      rainPlan: 'Already indoors. Make popcorn two ways and compare.',
      soundtrack: 'Movie night classics',
    },
    {
      activity: 'Take a Walk Around Town',
      suggestedPlace: 'Your neighborhood',
      bondingPrompt: 'Where do you want to explore next?',
      vibe: 'Adventurous',
      duration: '1-2 hours',
      funTwist: 'Pick a color and photograph five things that match.',
      rainPlan: 'Do a window-shopping loop and pick dream buys.',
      soundtrack: 'City stroll playlist',
    },
    {
      activity: 'Stargazing',
      suggestedPlace: 'Outside under the stars',
      bondingPrompt: 'What dream do you want to chase?',
      vibe: 'Romantic',
      duration: '1-2 hours',
      funTwist: 'Make up constellations and name them after inside jokes.',
      rainPlan: 'Use a stargazing app and project stars on the ceiling.',
      soundtrack: 'Ambient night sky',
    },
  ],
  'Small Spend': [
    {
      activity: 'Get Dinner Out',
      suggestedPlace: 'Your go-to restaurant',
      bondingPrompt: 'What\'s something new about me you discovered?',
      vibe: 'Romantic',
      duration: '2-4 hours',
      funTwist: 'Order one surprise dish for the table.',
      rainPlan: 'Pick a cozy booth and do dessert flight.',
      soundtrack: 'Warm dinner jazz',
    },
    {
      activity: 'Coffee and Chat',
      suggestedPlace: 'A nice café',
      bondingPrompt: 'What do you appreciate about us?',
      vibe: 'Cozy',
      duration: '30-60 min',
      funTwist: 'Write each other a one-sentence postcard.',
      rainPlan: 'Find a window seat and do a people-watch story game.',
      soundtrack: 'Morning cafe playlist',
    },
    {
      activity: 'Lunch at a New Place',
      suggestedPlace: 'Somewhere you\'ve wanted to try',
      bondingPrompt: 'What adventure should we take?',
      vibe: 'Adventurous',
      duration: '1-2 hours',
      funTwist: 'Rate every bite and rank the top three.',
      rainPlan: 'Split two entrees and compare favorites.',
      soundtrack: 'Sunny afternoon tunes',
    },
    {
      activity: 'Mini Golf',
      suggestedPlace: 'Local mini golf spot',
      bondingPrompt: 'Make me laugh—tell me your silliest story.',
      vibe: 'Playful',
      duration: '1-2 hours',
      funTwist: 'Winner chooses the next date theme.',
      rainPlan: 'Play arcade games at the same venue if available.',
      soundtrack: 'Retro arcade hits',
    },
    {
      activity: 'Browse the Bookstore',
      suggestedPlace: 'Local bookstore',
      bondingPrompt: 'What book would you gift me?',
      vibe: 'Cozy',
      duration: '1-2 hours',
      funTwist: 'Pick a book for each other under 10 minutes.',
      rainPlan: 'Do the same at the bookstore cafe.',
      soundtrack: 'Soft piano',
    },
    {
      activity: 'Ice Cream Run',
      suggestedPlace: 'Your favorite ice cream place',
      bondingPrompt: 'What flavor reminds you of me?',
      vibe: 'Playful',
      duration: '30-60 min',
      funTwist: 'Do a flavor swap and guess the ingredients.',
      rainPlan: 'Try hot chocolate or a warm dessert instead.',
      soundtrack: 'Fun summer pop',
    },
    {
      activity: 'Casual Brunch',
      suggestedPlace: 'Neighborhood café',
      bondingPrompt: 'What\'s something you\'ve been thinking about?',
      vibe: 'Cozy',
      duration: '1-2 hours',
      funTwist: 'Build a shared "top three" list for the month.',
      rainPlan: 'Do a slow brunch and plan a cozy afternoon indoors.',
      soundtrack: 'Lazy brunch classics',
    },
    {
      activity: 'Play Games Together',
      suggestedPlace: 'At home or a game café',
      bondingPrompt: 'What makes you happy right now?',
      vibe: 'Playful',
      duration: '2-4 hours',
      funTwist: 'Loser does a silly victory lap dance.',
      rainPlan: 'Already indoors. Add a snack draft.',
      soundtrack: 'Chiptune game mix',
    },
  ],
  Expensive: [
    {
      activity: 'Nice Dinner Out',
      suggestedPlace: 'A restaurant you\'ve wanted to try',
      bondingPrompt: 'What future do you want to build?',
      vibe: 'Romantic',
      duration: '2-4 hours',
      funTwist: 'Share a tasting plate and pick a favorite bite together.',
      rainPlan: 'Order a chef\'s special and make it a surprise.',
      soundtrack: 'Candlelit dinner classics',
    },
    {
      activity: 'Weekend Away',
      suggestedPlace: 'Somewhere nearby',
      bondingPrompt: 'What adventure excites you most?',
      vibe: 'Adventurous',
      duration: 'Half day',
      funTwist: 'Pick one spontaneous stop without telling each other.',
      rainPlan: 'Find a cozy cafe or museum as a backup stop.',
      soundtrack: 'Road trip favorites',
    },
    {
      activity: 'Brunch & Spend the Day',
      suggestedPlace: 'Fancy restaurant and exploring nearby',
      bondingPrompt: 'What makes you feel loved?',
      vibe: 'Romantic',
      duration: 'Half day',
      funTwist: 'Take turns choosing the next stop every hour.',
      rainPlan: 'Swap to indoor spots: gallery, arcade, or cinema.',
      soundtrack: 'Daydream pop',
    },
    {
      activity: 'Concert or Show',
      suggestedPlace: 'Local venue',
      bondingPrompt: 'What song reminds you of us?',
      vibe: 'Playful',
      duration: '2-4 hours',
      funTwist: 'Each pick a song to add to your shared playlist.',
      rainPlan: 'Go early for a cozy dinner and dessert.',
      soundtrack: 'Live show energy',
    },
    {
      activity: 'Day Trip Adventure',
      suggestedPlace: 'Somewhere an hour away',
      bondingPrompt: 'Where should we explore next?',
      vibe: 'Adventurous',
      duration: 'Half day',
      funTwist: 'Find the best local snack and rate it.',
      rainPlan: 'Visit a museum or indoor attraction nearby.',
      soundtrack: 'Adventure playlist',
    },
    {
      activity: 'Spa or Massage',
      suggestedPlace: 'Local spa',
      bondingPrompt: 'How do I make you feel cared for?',
      vibe: 'Cozy',
      duration: '2-4 hours',
      funTwist: 'Pick a new tea blend to try together.',
      rainPlan: 'Do a bath night at home with face masks.',
      soundtrack: 'Zen ambient',
    },
    {
      activity: 'Nice Hotel Night',
      suggestedPlace: 'A hotel in your area',
      bondingPrompt: 'What moment with you changed me?',
      vibe: 'Romantic',
      duration: 'Half day',
      funTwist: 'Order room service and do a dessert taste test.',
      rainPlan: 'Make a room picnic and watch the city lights.',
      soundtrack: 'Late-night lounge',
    },
    {
      activity: 'Special Dinner Date',
      suggestedPlace: 'Your favorite upscale spot',
      bondingPrompt: 'What are we building together?',
      vibe: 'Romantic',
      duration: '2-4 hours',
      funTwist: 'Dress to a theme and take a photo booth shot.',
      rainPlan: 'Choose a spot with a cozy bar or dessert lounge.',
      soundtrack: 'Classic romance',
    },
  ],
}

export function getRandomDateIdea(budget: BudgetLevel, vibe?: Vibe): DateIdea {
  const ideas = dateIdeas[budget]
  const filtered = vibe ? ideas.filter(idea => idea.vibe === vibe) : ideas
  const pool = filtered.length > 0 ? filtered : ideas
  return pool[Math.floor(Math.random() * pool.length)]
}

export function getRandomBudget(): BudgetLevel {
  const budgets: BudgetLevel[] = ['Free', 'Small Spend', 'Expensive']
  return budgets[Math.floor(Math.random() * budgets.length)]
}

export type MiniGameType = 'Coin Flip' | 'Challenge' | 'Trivia'

export interface MiniGame {
  type: MiniGameType
  prompt: string
}

const miniGames: MiniGame[] = [
  {
    type: 'Coin Flip',
    prompt: 'Heads: pick the snacks. Tails: pick the movie.',
  },
  {
    type: 'Coin Flip',
    prompt: 'Heads: you choose the soundtrack. Tails: I choose the first stop.',
  },
  {
    type: 'Challenge',
    prompt: 'Each name three things you love about today, no repeats.',
  },
  {
    type: 'Challenge',
    prompt: 'Take a selfie recreating a favorite memory pose.',
  },
  {
    type: 'Challenge',
    prompt: 'Compliment sprint: 30 seconds of kind words each.',
  },
  {
    type: 'Trivia',
    prompt: 'What is my favorite comfort food? Winner gets first pick.',
  },
  {
    type: 'Trivia',
    prompt: 'Which movie quote best sums up us right now?',
  },
  {
    type: 'Trivia',
    prompt: 'What was our first shared song? Play it if you can.',
  },
]

export function getRandomMiniGame(): MiniGame {
  return miniGames[Math.floor(Math.random() * miniGames.length)]
}

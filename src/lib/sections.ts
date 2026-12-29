// One place for the three sections: names, colours, links and survey questions.
export type SectionKey = 'site' | 'her' | 'his' | 'long';

export const THEME: Record<SectionKey, { name: string; tag: string; mark: string; home: string; color: string; tint: string }> = {
  site: { name: 'The Second Spring',  tag: 'Midlife health', mark: '/favicon.svg', home: '/',          color: '#A4501C', tint: '#FBE6D6' },
  her:  { name: 'Her Midlife',        tag: 'Women’s health after 40', mark: '/favicon-her.svg', home: '/spring',    color: '#AD2E5B', tint: '#FBDFE8' },
  his:  { name: 'His Midlife',        tag: 'Men’s health after 40', mark: '/favicon-wind.svg', home: '/wind',      color: '#14589E', tint: '#DAEAFB' },
  long: { name: 'Life Begins After 40', tag: 'Healthy ageing', mark: '/favicon-longevity.svg', home: '/longevity', color: '#1C7A50', tint: '#DAF1E3' },
};

export const MENU: Record<SectionKey, [string, string][]> = {
  site: [['Women', '/spring'], ['Men', '/wind'], ['40+', '/longevity'], ['Articles', '/articles'], ['About', '/about'], ['Contact', '/contact']],
  her:  [['Guide', '/guide'], ['Articles', '/blog'], ['Survey', '/survey/women'], ['Symptom check', '/quiz'], ['Myths & facts', '/myths'], ['Community', '/community'], ['About', '/about']],
  his:  [['Guide', '/wind/guide'], ['Articles', '/wind/blog'], ['Survey', '/survey/men'], ['Symptom check', '/wind/quiz'], ['Myths & facts', '/wind/myths'], ['About', '/about']],
  long: [['Guide', '/longevity/guide'], ['Articles', '/longevity/blog'], ['Survey', '/survey/40-plus'], ['Myths & facts', '/longevity/myths'], ['About', '/about']],
};

// "read" lists the articles suggested when someone picks this topic.
export interface Topic { label: string; read: string[] }
export interface Survey {
  section: Exclude<SectionKey, 'site'>;
  label: string; title: string;
  ages: string[];
  topicQuestion: string;
  topics: Topic[];
  lastQuestion: string;
  lastOptions: string[];
}

export const SURVEYS: Record<string, Survey> = {
  women: {
    section: 'her', label: 'Women’s survey', title: 'How is midlife treating you?',
    ages: ['Under 40', '40 to 44', '45 to 49', '50 or older'],
    topicQuestion: 'What bothers you most right now?',
    topics: [
      { label: 'Sleep', read: ['insomnia-sleep-problems-perimenopause', 'night-sweats-mattress-bedroom-fixes-india'] },
      { label: 'Mood', read: ['perimenopause-anxiety-mood-swings', 'can-perimenopause-cause-depression', 'perimenopause-anxiety-triggers-easily'] },
      { label: 'Periods', read: ['heavy-periods-perimenopause-treatment', 'perimenopause-symptoms-between-periods'] },
      { label: 'Weight', read: ['perimenopause-weight-gain-belly-fat', 'perimenopause-weight-loss-what-works'] },
      { label: 'Something else', read: ['what-is-perimenopause', 'seven-signs-of-perimenopause', 'get-doctor-take-perimenopause-seriously'] },
    ],
    lastQuestion: 'What would help you most?',
    lastOptions: ['Plain-language reading', 'Talking to a doctor', 'Hearing from other women', 'Food and exercise ideas'],
  },
  men: {
    section: 'his', label: 'Men’s survey', title: 'How is life after 40 treating you?',
    ages: ['Under 40', '40 to 44', '45 to 49', '50 or older'],
    topicQuestion: 'What bothers you most right now?',
    topics: [
      { label: 'Low energy', read: ['iron-deficiency-fatigue-testosterone-midlife-men', 'andropause-symptoms-by-decade-40s-50s-60s'] },
      { label: 'Mood or stress', read: ['cortisol-stress-and-testosterone', 'doctors-dismiss-symptoms-as-stress'] },
      { label: 'Strength or weight', read: ['diabetes-metabolic-syndrome-low-testosterone', 'foods-worsen-belly-fat-testosterone-decline'] },
      { label: 'Sex drive', read: ['erectile-dysfunction-testosterone-connection-midlife-men', 'blood-pressure-medication-libido-testosterone-midlife-men'] },
      { label: 'Sleep', read: ['snoring-and-your-partner', 'sleep-testosterone-two-way-link'] },
    ],
    lastQuestion: 'What would help you most?',
    lastOptions: ['Plain-language reading', 'Knowing which tests to get', 'Talking to a doctor', 'Food and exercise ideas'],
  },
  '40-plus': {
    section: 'long', label: '40+ survey', title: 'What do you want from the next 20 years?',
    ages: ['Under 45', '45 to 54', '55 to 64', '65 or older'],
    topicQuestion: 'What do you most want to improve?',
    topics: [
      { label: 'Food', read: ['indian-food-longevity', 'ultra-processed-foods-healthy-ageing-evidence', 'muscle-protein-synthesis-ageing-protein-needs'] },
      { label: 'Movement', read: ['strength-training-longevity', 'walking-longevity', 'exercise-motivation-consistency-after-40'] },
      { label: 'Sleep', read: ['sleep-circadian-rhythm-timing', 'sleep-apnoea-ageing-longevity-risk'] },
      { label: 'Stress', read: ['chronic-stress-resilience-longevity', 'journaling-longevity-brain-stress'] },
      { label: 'Health checks', read: ['annual-health-checkups-after-40-50-60-what-to-test', 'understanding-cholesterol-numbers-ldl-hdl-triglycerides-after-40', 'blood-pressure-after-40-why-it-rises-what-helps'] },
    ],
    lastQuestion: 'What usually gets in the way?',
    lastOptions: ['No time', 'Not sure what is right', 'Hard to keep it up', 'Health problems'],
  },
};

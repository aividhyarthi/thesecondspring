// Topic hubs: one landing page per subject, per programme. Each has its own
// title, description, H1, intro and links to the matching guides so search
// engines and AI answers see a clear topic page rather than a generic list.

export interface TopicHub {
  slug: string;
  label: string;
  /** <title>, kept under ~60 characters including the brand suffix. */
  title: string;
  /** Meta description, 140–160 characters. */
  description: string;
  h1: string;
  intro: string;
  keywords: string[];
  /** Article tags (lowercase) that belong to this hub. */
  tags: string[];
  links: { label: string; href: string }[];
}

export type HubProgramme = 'women' | 'men' | 'longevity';

export const HUB_BASE: Record<HubProgramme, { journal: string; base: string; name: string; collection: string }> = {
  women: { journal: '/blog', base: '/blog/category', name: 'Her Midlife', collection: 'blog' },
  men: { journal: '/wind/blog', base: '/wind/blog/category', name: 'His Midlife', collection: 'wind-blog' },
  longevity: { journal: '/longevity/blog', base: '/longevity/blog/category', name: 'Life Begins After 40', collection: 'longevity-blog' },
};

export const MEN_HUBS: TopicHub[] = [
  {
    slug: 'low-energy-fatigue', label: 'Energy & Fatigue',
    title: 'Low Energy & Fatigue in Men After 40 | His Midlife',
    description: 'Why Indian men feel tired after 40: low testosterone, stress, cortisol, sleep and diet. Plain-language articles on causes, tests and what actually helps.',
    h1: 'Low energy and fatigue in men after 40',
    intro: 'Feeling flat, tired or slower than you used to is one of the most common reasons men start looking into andropause. It can come from falling testosterone, but also from poor sleep, stress, thyroid or blood sugar problems. These articles explain how to tell the difference and what to ask your doctor.',
    keywords: ['fatigue in men over 40', 'low testosterone fatigue', 'tired all the time men India', 'cortisol and energy', 'andropause symptoms'],
    tags: ['fatigue', 'energy', 'cortisol', 'stress', 'workplace stress', 'recovery'],
    links: [{ label: 'Energy & fatigue guide', href: '/wind/guide/energy' }, { label: 'Low testosterone symptoms', href: '/wind/guide/symptoms' }, { label: 'Free symptom check for men', href: '/wind/quiz' }],
  },
  {
    slug: 'testosterone-testing', label: 'Testosterone Testing',
    title: 'Testosterone Testing & Diagnosis in India | His Midlife',
    description: 'Which testosterone tests to ask for, when to take them, what the numbers mean and how doctors diagnose late-onset hypogonadism. Written for Indian men.',
    h1: 'Testosterone testing and diagnosis',
    intro: 'A single blood test can mislead, because testosterone is highest in the morning and varies from day to day. These articles explain which tests are worth asking for, how to read the results and what a doctor looks for before diagnosing late-onset hypogonadism.',
    keywords: ['testosterone test India', 'low testosterone diagnosis', 'late-onset hypogonadism', 'testosterone blood test cost', 'andropause test'],
    tags: ['testosterone test', 'late-onset hypogonadism', 'health advocacy', 'diabetes'],
    links: [{ label: 'Talking to your doctor', href: '/wind/guide/talk-to-doctor' }, { label: 'Andropause guide', href: '/wind/guide' }, { label: 'Myths & facts', href: '/wind/myths' }],
  },
  {
    slug: 'mood-mental-health', label: 'Mood & Mental Health',
    title: 'Mood, Anxiety & Mental Health in Midlife Men | His Midlife',
    description: 'Irritability, low mood, anxiety and brain fog in men over 40: how hormones, stress and life pressure interact, and when to get help. For Indian men.',
    h1: 'Mood and mental health in midlife men',
    intro: 'Many men notice irritability, low mood, anxiety or poor focus in their 40s and 50s and assume it is just stress. Hormones, sleep, work and family pressure can all play a part. These articles look at the evidence and at when it is worth speaking to a doctor or counsellor.',
    keywords: ['mood swings men over 40', 'low testosterone depression', 'male midlife anxiety', 'brain fog men', 'mental health Indian men'],
    tags: ['mood', 'mental health', 'confidence', 'identity', 'relationships', 'brain fog', 'anxiety', 'family', 'fatherhood', 'career', 'financial stress', 'caregiving'],
    links: [{ label: 'Mood guide', href: '/wind/guide/mood' }, { label: 'Free symptom check', href: '/wind/quiz' }, { label: 'Talking to your doctor', href: '/wind/guide/talk-to-doctor' }],
  },
  {
    slug: 'sleep', label: 'Sleep',
    title: 'Sleep Problems in Men After 40 | His Midlife',
    description: 'How poor sleep and sleep apnoea lower testosterone and energy in men over 40, and what to change first. Evidence-based articles for Indian men.',
    h1: 'Sleep and testosterone in men over 40',
    intro: 'Sleep and testosterone affect each other. Short or broken sleep, and untreated sleep apnoea, can lower testosterone, while low energy can make sleep worse. These articles cover what the research shows and simple changes that usually help.',
    keywords: ['sleep and testosterone', 'sleep apnoea men', 'insomnia men over 40', 'night waking men', 'andropause sleep'],
    tags: ['sleep'],
    links: [{ label: 'Sleep guide for men', href: '/wind/guide/sleep' }, { label: 'Energy & fatigue guide', href: '/wind/guide/energy' }],
  },
  {
    slug: 'muscle-strength-fitness', label: 'Muscle, Strength & Fitness',
    title: 'Muscle Loss, Strength & Fitness After 40 | His Midlife',
    description: 'Why men lose muscle and strength after 40, how strength training, protein and recovery help, and what to know about gym shortcuts. For Indian men.',
    h1: 'Muscle, strength and fitness after 40',
    intro: 'Men lose muscle gradually from their 30s, and the loss speeds up when testosterone, activity and protein intake fall. Strength training, enough protein and recovery are the best-evidenced responses. These articles cover training, weight, joints and what to avoid.',
    keywords: ['muscle loss after 40', 'strength training for men over 40', 'low testosterone muscle', 'protein for Indian men', 'weight gain andropause'],
    tags: ['muscle loss', 'exercise', 'fitness', 'weight gain', 'weight', 'joint pain', 'grooming'],
    links: [{ label: 'Muscle & strength guide', href: '/wind/guide/muscle' }, { label: 'Myths & facts', href: '/wind/myths' }],
  },
  {
    slug: 'nutrition-supplements', label: 'Nutrition & Supplements',
    title: 'Nutrition & Supplements for Men Over 40 | His Midlife',
    description: 'What to eat, which supplements have real evidence and which are hype, including Ayurvedic herbs, for men over 40 in India. Honest, sourced articles.',
    h1: 'Nutrition and supplements for men over 40',
    intro: 'Most testosterone and vitality supplements are marketed far beyond what the evidence supports. These articles look at food first, then at individual supplements and Ayurvedic herbs, what studies show, and what is worth discussing with your doctor.',
    keywords: ['supplements for men over 40', 'testosterone booster India', 'ashwagandha men', 'diet for low testosterone', 'Ayurveda for men'],
    tags: ['supplements', 'nutrition', 'diet', 'foods', 'ayurveda', 'gut health'],
    links: [{ label: 'Myths & facts', href: '/wind/myths' }, { label: 'Energy & fatigue guide', href: '/wind/guide/energy' }],
  },
  {
    slug: 'sexual-health-libido', label: 'Libido & Sexual Health',
    title: 'Low Libido & Sexual Health in Men Over 40 | His Midlife',
    description: 'Low sex drive and erection changes in men over 40: hormonal and non-hormonal causes, tests and treatments, explained plainly for Indian men.',
    h1: 'Libido and sexual health in men over 40',
    intro: 'A lower sex drive or changes in erections are common after 40 and have many possible causes, from testosterone to blood pressure, diabetes, stress and relationship strain. These articles explain the options and how to raise it with a doctor.',
    keywords: ['low libido men over 40', 'erectile changes midlife', 'low testosterone sex drive', 'male sexual health India'],
    tags: ['libido'],
    links: [{ label: 'Sexual health guide', href: '/wind/guide/sexual-health' }, { label: 'Talking to your doctor', href: '/wind/guide/talk-to-doctor' }],
  },
  {
    slug: 'heart-metabolic-health', label: 'Heart & Metabolic Health',
    title: 'Heart Health, Diabetes & Testosterone | His Midlife',
    description: 'How low testosterone, diabetes, weight and inflammation connect to heart health in Indian men over 40, and which checks are worth having each year.',
    h1: 'Heart and metabolic health in midlife men',
    intro: 'Low testosterone, type 2 diabetes, belly fat and heart disease often occur together in Indian men. These articles explain the links, what is cause and what is association, and the checks worth having every year.',
    keywords: ['testosterone and diabetes', 'heart health men over 40 India', 'metabolic syndrome men', 'low testosterone heart'],
    tags: ['heart health', 'diabetes', 'inflammation'],
    links: [{ label: 'Andropause guide', href: '/wind/guide' }, { label: 'Free symptom check', href: '/wind/quiz' }],
  },
];

export const LONGEVITY_HUBS: TopicHub[] = [
  {
    slug: 'food-nutrition', label: 'Food & Nutrition',
    title: 'Healthy Eating After 40: Indian Diet & Nutrition',
    description: 'What to eat after 40 for energy, blood sugar and a longer healthy life, built around the Indian plate: dal, curd, millets, vegetables and protein.',
    h1: 'Food and nutrition after 40',
    intro: 'A mostly whole-food Indian plate with enough protein is one of the best-supported habits for healthy ageing. These articles cover protein, millets, blood sugar, gut health and common supplements, with the evidence and what it means for Indian kitchens.',
    keywords: ['healthy diet after 40 India', 'Indian diet for longevity', 'protein for Indians', 'millets blood sugar', 'gut health'],
    tags: ['nutrition', 'indian diet', 'gut health', 'digestive health', 'blood sugar', 'supplements'],
    links: [{ label: 'Food & nutrition guide', href: '/longevity/guide/food' }, { label: 'Myths & facts', href: '/longevity/myths' }],
  },
  {
    slug: 'movement-strength', label: 'Movement & Strength',
    title: 'Exercise & Strength Training After 40 | Life Begins After 40',
    description: 'How much exercise you need after 40, why strength training matters for muscle, bones and joints, and how to start safely in India.',
    h1: 'Movement and strength after 40',
    intro: 'Regular brisk activity plus strength training twice a week protects muscle, bone, joints and mood. These articles explain how to start, what to prioritise and how to look after joints and bones.',
    keywords: ['strength training after 40', 'exercise for longevity', 'bone health', 'joint health', 'walking benefits'],
    tags: ['exercise', 'movement', 'strength training', 'muscle health', 'joint health', 'bone health'],
    links: [{ label: 'Movement & strength guide', href: '/longevity/guide/movement' }, { label: 'Longevity guide', href: '/longevity/guide' }],
  },
  {
    slug: 'sleep-recovery', label: 'Sleep & Recovery',
    title: 'Sleep and Recovery After 40 | Life Begins After 40',
    description: 'Why sleep changes after 40, how regular sleep timing, light and routine help, and when sleep problems need a doctor. Evidence-aware and India-specific.',
    h1: 'Sleep and recovery after 40',
    intro: 'Sleep is one of the strongest levers for healthy ageing, affecting mood, weight, blood sugar and memory. These articles cover sleep timing, routines, common problems such as snoring and night waking, and when to get help.',
    keywords: ['sleep after 40', 'insomnia causes', 'sleep and ageing', 'sleep routine India'],
    tags: ['sleep'],
    links: [{ label: 'Sleep & rhythm guide', href: '/longevity/guide/sleep-rhythm' }],
  },
  {
    slug: 'mind-stress', label: 'Mind, Stress & Connection',
    title: 'Stress, Mental Health & Social Connection | Life Begins After 40',
    description: 'How chronic stress, anxiety and loneliness affect ageing, and practical ways to build resilience, purpose and connection after 40.',
    h1: 'Stress, mind and connection',
    intro: 'Chronic stress, isolation and poor mental health shorten healthy life as surely as poor diet. These articles cover stress management, anxiety, purpose and relationships, with practical steps that fit Indian family life.',
    keywords: ['stress management after 40', 'mental health midlife', 'social connection and longevity', 'anxiety'],
    tags: ['mental health', 'stress management', 'stress', 'anxiety', 'purpose', 'social connection', 'family health', 'caregiving'],
    links: [{ label: 'Mind & stress guide', href: '/longevity/guide/mind-stress' }],
  },
  {
    slug: 'heart-metabolic-health', label: 'Heart & Metabolic Health',
    title: 'Heart Health, Blood Sugar & Prevention After 40',
    description: 'Blood pressure, blood sugar, cholesterol and metabolic health in Indians over 40: what to check each year and which habits move the numbers.',
    h1: 'Heart, blood sugar and preventive health',
    intro: 'Indians develop heart disease and type 2 diabetes earlier than many populations, so yearly checks matter after 40. These articles explain the numbers to track and the habits that move them.',
    keywords: ['heart health India', 'blood sugar after 40', 'preventive health check', 'metabolic health', 'cholesterol'],
    tags: ['heart health', 'metabolic health', 'preventive health', 'blood sugar'],
    links: [{ label: 'Longevity guide', href: '/longevity/guide' }, { label: 'Myths & facts', href: '/longevity/myths' }],
  },
  {
    slug: 'brain-cognitive-health', label: 'Brain & Cognitive Health',
    title: 'Brain Health & Memory After 40 | Life Begins After 40',
    description: 'What protects memory and thinking as you age: sleep, exercise, diet, social life and blood pressure. Evidence-aware articles for Indian readers.',
    h1: 'Brain and cognitive health',
    intro: 'Memory and thinking are shaped by sleep, blood pressure, activity, diet and social life. These articles summarise research on brain health and separate what helps from what is marketed.',
    keywords: ['brain health after 40', 'memory and ageing', 'cognitive health', 'dementia prevention'],
    tags: ['cognitive health', 'brain health'],
    links: [{ label: 'Sleep & rhythm guide', href: '/longevity/guide/sleep-rhythm' }, { label: 'Movement guide', href: '/longevity/guide/movement' }],
  },
  {
    slug: 'ayurveda-traditional-medicine', label: 'Ayurveda & Traditional Medicine',
    title: 'Ayurveda & Traditional Medicine: What the Evidence Says',
    description: 'Ayurveda, homeopathy and traditional practices for ageing well: what has evidence, what does not, and how to use them safely with modern care.',
    h1: 'Ayurveda and traditional medicine',
    intro: 'Many Indians combine traditional practices with modern care. These articles look honestly at what the research supports, what it does not, and how to use traditional approaches safely alongside your doctor’s advice.',
    keywords: ['Ayurveda for healthy ageing', 'homeopathy evidence', 'traditional medicine India', 'ashwagandha evidence'],
    tags: ['ayurveda', 'homeopathy', 'traditional medicine', 'traditional practices', 'evidence-based medicine'],
    links: [{ label: 'Ayurveda guide', href: '/longevity/guide/ayurveda' }, { label: 'Myths & facts', href: '/longevity/myths' }],
  },
  {
    slug: 'body-skin-senses', label: 'Skin, Eyes & Senses',
    title: 'Skin, Eye, Dental & Hearing Health After 40',
    description: 'Skin, eye, dental and hearing changes after 40 and how to protect them, from sun care to regular screening. Practical articles for India.',
    h1: 'Skin, eyes, teeth and senses after 40',
    intro: 'Skin, vision, hearing and dental health change gradually after 40, and simple screening catches many problems early. These articles cover what to expect and when to see a specialist.',
    keywords: ['eye health after 40', 'skin ageing India', 'dental health midlife', 'hearing loss'],
    tags: ['skin health', 'eye health', 'dental health', 'sensory health', 'immunity', 'travel health'],
    links: [{ label: 'Longevity guide', href: '/longevity/guide' }],
  },
];

export const HUBS: Record<HubProgramme, TopicHub[]> = { women: [], men: MEN_HUBS, longevity: LONGEVITY_HUBS };

export const hubFor = (p: HubProgramme, slug: string) => HUBS[p].find((h) => h.slug === slug);

export function postsInHub<T extends { data: { tags?: string[] } }>(posts: T[], hub: TopicHub): T[] {
  return posts.filter((p) => (p.data.tags || []).some((t) => hub.tags.includes(t.toLowerCase())));
}

export function hubsForTags(p: HubProgramme, tags: string[] = []): TopicHub[] {
  const lower = tags.map((t) => t.toLowerCase());
  return HUBS[p].filter((h) => h.tags.some((t) => lower.includes(t)));
}

/** SEO copy for the existing women's category pages (slugs live in blog-categories.ts). */
export const WOMEN_SEO: Record<string, { title: string; description: string; h1: string; intro: string; keywords: string[]; links: { label: string; href: string }[] }> = {
  'natural-remedies': {
    title: 'Natural Remedies for Perimenopause: What Works | Her Midlife',
    description: 'Natural and lifestyle approaches to perimenopause symptoms in India, with an honest look at the evidence for herbs, supplements, diet and exercise.',
    h1: 'Natural remedies for perimenopause',
    intro: 'Many women want to start with food, exercise, herbs and lifestyle before medication. These articles look at what research supports, what is hype and how to use natural approaches safely, including alongside hormone therapy.',
    keywords: ['natural remedies for perimenopause', 'perimenopause supplements India', 'ayurveda for menopause', 'lifestyle changes perimenopause'],
    links: [{ label: 'Myths & facts', href: '/myths' }, { label: 'Symptom library', href: '/guide/symptoms' }],
  },
  symptoms: {
    title: 'Perimenopause Symptoms Explained, Cause by Cause | Her Midlife',
    description: 'Individual perimenopause symptoms explained: hot flashes, brain fog, hair loss, breast pain and more. What causes each one and what helps, for Indian women.',
    h1: 'Perimenopause symptoms explained',
    intro: 'Perimenopause can cause dozens of symptoms, many of them surprising. Each article here takes one symptom, explains why it happens and what helps, and when it is worth seeing a doctor.',
    keywords: ['perimenopause symptoms', 'signs of perimenopause', 'hot flashes causes', 'perimenopause brain fog', 'perimenopause hair loss'],
    links: [{ label: 'Symptom library', href: '/guide/symptoms' }, { label: 'Free symptom check', href: '/quiz' }],
  },
  'body-pain': {
    title: 'Joint Pain, Body Aches & Perimenopause | Her Midlife',
    description: 'Joint pain, back pain, hip pain, bloating and cramps in perimenopause: how falling oestrogen affects the body and which treatments and habits help.',
    h1: 'Joint pain, body aches and bloating in perimenopause',
    intro: 'Aches and pains are often put down to age, but falling oestrogen can affect joints, muscles and the gut. These articles explain the link and what helps.',
    keywords: ['perimenopause joint pain', 'perimenopause back pain', 'perimenopause bloating', 'oestrogen and joint pain'],
    links: [{ label: 'Symptom library', href: '/guide/symptoms' }, { label: 'Talking to your doctor', href: '/guide/talk-to-doctor' }],
  },
  'cycles-bleeding': {
    title: 'Irregular & Heavy Periods in Perimenopause | Her Midlife',
    description: 'Irregular cycles, heavy bleeding, spotting and clots in perimenopause: what is normal, what is not, and when to see a doctor. Written for Indian women.',
    h1: 'Irregular periods and heavy bleeding in perimenopause',
    intro: 'Changing cycles are often the first sign of perimenopause, but some bleeding patterns need checking. These articles explain what is common, what is not and which tests and treatments are used.',
    keywords: ['irregular periods perimenopause', 'heavy bleeding perimenopause', 'spotting perimenopause', 'when to see a doctor perimenopause'],
    links: [{ label: 'What is perimenopause?', href: '/perimenopause' }, { label: 'Talking to your doctor', href: '/guide/talk-to-doctor' }],
  },
  'sexual-intimate-health': {
    title: 'Vaginal Dryness, Libido & Intimacy in Menopause | Her Midlife',
    description: 'Vaginal dryness, painful sex, low libido and urinary symptoms in perimenopause and menopause: causes and effective treatments, discussed plainly.',
    h1: 'Sexual and intimate health in perimenopause and menopause',
    intro: 'Vaginal dryness, pain, low desire and urinary symptoms are common and very treatable, but rarely discussed. These articles give practical, honest answers.',
    keywords: ['vaginal dryness menopause', 'low libido perimenopause', 'genitourinary syndrome of menopause', 'painful sex menopause'],
    links: [{ label: 'Sexual wellness guide', href: '/guide/sexual-wellness' }],
  },
  'mental-health': {
    title: 'Perimenopause Anxiety, Mood Swings & Brain Fog | Her Midlife',
    description: 'Anxiety, mood swings, depression and brain fog in perimenopause: how hormones affect the brain, and the treatments and habits that help. For Indian women.',
    h1: 'Mood, anxiety and brain fog in perimenopause',
    intro: 'Mood changes, anxiety and brain fog are among the most distressing perimenopause symptoms and are often missed. These articles explain the hormonal link and what can help.',
    keywords: ['perimenopause anxiety', 'perimenopause mood swings', 'perimenopause brain fog', 'perimenopause depression'],
    links: [{ label: 'Mood & memory guide', href: '/guide/mood-memory' }, { label: 'Free symptom check', href: '/quiz' }],
  },
  understanding: {
    title: 'What Is Perimenopause? Signs, Age & Stages | Her Midlife',
    description: 'What perimenopause is, when it starts in Indian women, how to recognise it and what to expect, with the hormones involved explained simply.',
    h1: 'Understanding perimenopause',
    intro: 'Perimenopause is the transition before menopause, often starting in the 40s and sometimes earlier. These articles explain the hormones, the timeline and the early signs.',
    keywords: ['what is perimenopause', 'perimenopause age India', 'perimenopause vs menopause', 'early signs of perimenopause'],
    links: [{ label: 'What is perimenopause?', href: '/perimenopause' }, { label: 'Menopause explained', href: '/menopause' }],
  },
  life: {
    title: 'Perimenopause at Work, in Relationships & Family | Her Midlife',
    description: 'Perimenopause and daily life in India: work, relationships, pregnancy questions and family. Practical, honest articles for women in their 40s.',
    h1: 'Life with perimenopause',
    intro: 'Perimenopause affects work, marriage, family and plans, not just the body. These articles deal with the everyday side of the transition.',
    keywords: ['perimenopause at work', 'perimenopause relationships', 'perimenopause pregnancy', 'working women perimenopause'],
    links: [{ label: 'Community Q&A', href: '/community' }, { label: 'Talking to your doctor', href: '/guide/talk-to-doctor' }],
  },
};

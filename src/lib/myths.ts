// Myths vs facts used on the home page and the His Midlife / Life Begins After 40
// myth pages. Keep each fact short, specific and checkable; link to a guide for detail.

export interface Myth {
  myth: string;
  fact: string;
  href?: string;
}

export const HER_MYTHS: Myth[] = [
  {
    myth: 'Menopause symptoms only start after your periods stop.',
    fact: 'Most symptoms start in perimenopause, on average about four years before the last period. Mood changes, poor sleep and irregular periods often come first, while periods are still happening.',
    href: '/perimenopause',
  },
  {
    myth: 'A blood test can tell you if you are in perimenopause.',
    fact: 'In women over 45, perimenopause is diagnosed from symptoms and cycle changes. Hormone levels swing from day to day, so a single “normal” result does not rule it out.',
    href: '/guide/talk-to-doctor',
  },
  {
    myth: 'Hormone therapy (HRT) causes breast cancer, so nobody should take it.',
    fact: 'For most healthy women under 60, or within 10 years of menopause, the benefits of HRT for symptoms outweigh the risks. The risk depends on the type, dose and your own history, which is a conversation to have with a doctor.',
    href: '/myths',
  },
  {
    myth: 'Feeling anxious or low in your 40s is “just stress”.',
    fact: 'Falling and fluctuating oestrogen affects mood chemistry directly. New anxiety, irritability or low mood in your 40s is a recognised perimenopause symptom and deserves proper attention.',
    href: '/guide/mood-memory',
  },
];

export const HIS_MYTHS: Myth[] = [
  {
    myth: 'Men go through a “male menopause” just like women.',
    fact: 'Testosterone falls slowly, by roughly 1–2% a year after 40, not suddenly. Many men never develop symptoms. Those who do have a condition doctors call late-onset hypogonadism.',
    href: '/wind/guide',
  },
  {
    myth: 'Low energy and low libido in your 40s are just ageing.',
    fact: 'They can be signs of low testosterone, but also of diabetes, thyroid problems, sleep apnoea or depression. All of these are worth checking, and most are treatable.',
    href: '/wind/guide/symptoms',
  },
  {
    myth: 'One testosterone test is enough to know.',
    fact: 'Testosterone is highest in the morning and varies day to day. Guidelines ask for at least two early-morning tests before calling it low.',
    href: '/wind/guide/talk-to-doctor',
  },
  {
    myth: 'Testosterone injections from the gym are a safe shortcut.',
    fact: 'Unprescribed testosterone can shut down your own production, reduce fertility and raise red blood cell counts. Treatment, if needed, should be prescribed and monitored by a doctor.',
    href: '/wind/guide/talk-to-doctor',
  },
  {
    myth: 'Lifestyle changes cannot move testosterone much.',
    fact: 'Losing belly fat, strength training, better sleep and less alcohol can raise testosterone meaningfully. In Indian studies, about 1 in 5 men with type 2 diabetes had low testosterone, so blood sugar control matters too.',
    href: '/wind/guide/energy',
  },
  {
    myth: 'Only older men need to think about this.',
    fact: 'Testosterone starts falling from the late 30s. Men in their 40s with central obesity or diabetes are often affected earlier than they expect.',
    href: '/wind/guide/muscle',
  },
];

export const LONGEVITY_MYTHS: Myth[] = [
  {
    myth: 'Longevity is mostly in your genes.',
    fact: 'Genes matter, but daily habits and managing blood pressure, blood sugar and weight shape most of how healthily you age.',
    href: '/longevity/guide',
  },
  {
    myth: 'You need expensive supplements to age well.',
    fact: 'The strongest evidence is for the basics: movement, strength training, enough protein, sleep, not smoking and little or no alcohol. Few supplements have good evidence for healthy people.',
    href: '/longevity/guide/food',
  },
  {
    myth: 'Lifting weights after 40 is risky.',
    fact: 'For most people, strength training is one of the safest and most useful habits after 40. It slows the loss of muscle and bone and lowers the risk of falls later.',
    href: '/longevity/guide/movement',
  },
  {
    myth: 'If you feel fine, you don’t need check-ups.',
    fact: 'High blood pressure, diabetes and high cholesterol usually have no symptoms. South Asians develop them younger and at lower body weights, so regular checks after 40 matter.',
    href: '/longevity/guide',
  },
  {
    myth: 'Herbal means harmless.',
    fact: 'Many Ayurvedic routines fit well with modern evidence, but herbal products vary in quality and some interact with medicines. Check with your doctor before taking them.',
    href: '/longevity/guide/ayurveda',
  },
  {
    myth: 'Sleep is the first thing to cut when life gets busy.',
    fact: 'Regularly sleeping under 7 hours is linked with weight gain, higher blood sugar, poorer mood and memory. Sleep is a health habit, not a luxury.',
    href: '/longevity/guide/sleep-rhythm',
  },
];

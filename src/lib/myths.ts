// Myths vs facts used on the home page and the His Midlife / Life Begins After 40
// myth pages. Keep each fact short, specific and checkable; link to a guide for detail.

export interface Myth {
  myth: string;
  fact: string;
  href?: string;
  sources?: { name: string; url: string }[];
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
    fact: 'Testosterone falls gradually, by about 1–2% a year in midlife, not suddenly. Most men do not develop a deficiency. Those who do, with symptoms, have a condition doctors call late-onset hypogonadism.',
    sources: [{ name: 'Massachusetts Male Aging Study, 2002', url: 'https://pubmed.ncbi.nlm.nih.gov/11836290/' }, { name: 'European Male Ageing Study, 2010', url: 'https://pubmed.ncbi.nlm.nih.gov/20554979/' }, { name: 'NHS: The male menopause', url: 'https://www.nhs.uk/conditions/male-menopause/' }],
    href: '/wind/guide',
  },
  {
    myth: 'Low energy and low libido in your 40s are just ageing.',
    fact: 'They can be signs of low testosterone, but stress, depression, anxiety, diabetes and heart problems can cause them too. All are worth checking with a doctor.',
    sources: [{ name: 'NHS: The male menopause', url: 'https://www.nhs.uk/conditions/male-menopause/' }],
    href: '/wind/guide/symptoms',
  },
  {
    myth: 'One testosterone test is enough to know.',
    fact: 'Testosterone is best measured in the morning, before eating. Guidelines ask for a second fasting morning test to confirm a low result, and diagnose it only when there are also symptoms.',
    sources: [{ name: 'Endocrine Society guideline, 2018', url: 'https://pubmed.ncbi.nlm.nih.gov/29562364/' }],
    href: '/wind/guide/talk-to-doctor',
  },
  {
    myth: 'Testosterone injections from the gym are a safe shortcut.',
    fact: 'Unprescribed testosterone or steroids can lower sperm count, cause infertility, shrink the testicles and raise red blood cell counts. Treatment, if needed, should be prescribed and monitored by a doctor.',
    sources: [{ name: 'NHS: Anabolic steroid misuse', url: 'https://www.nhs.uk/conditions/anabolic-steroid-misuse/' }, { name: 'Endocrine Society guideline, 2018', url: 'https://pubmed.ncbi.nlm.nih.gov/29562364/' }],
    href: '/wind/guide/talk-to-doctor',
  },
  {
    myth: 'Lifestyle changes cannot move testosterone much.',
    fact: 'Losing excess weight does raise testosterone. Strength training and good sleep are well worth it for your health, but exercise alone has not reliably raised testosterone in older men. In Indian studies, roughly 1 in 5 men with type 2 diabetes had low testosterone.',
    sources: [{ name: 'Weight loss and testosterone: meta-analysis, 2013', url: 'https://pubmed.ncbi.nlm.nih.gov/23482592/' }, { name: 'Exercise and testosterone: meta-analysis, 2018', url: 'https://pubmed.ncbi.nlm.nih.gov/30692929/' }, { name: 'Indian men with diabetes, 2020', url: 'https://pubmed.ncbi.nlm.nih.gov/32755825/' }, { name: 'Indian expert opinion, 2023', url: 'https://pubmed.ncbi.nlm.nih.gov/36876281/' }],
    href: '/wind/guide/energy',
  },
  {
    myth: 'Only older men need to think about this.',
    fact: 'Low testosterone becomes more common with age, but it is not only about age. Obesity and type 2 diabetes can bring it on in midlife.',
    sources: [{ name: 'NHS: The male menopause', url: 'https://www.nhs.uk/conditions/male-menopause/' }, { name: 'Baltimore ageing study, 2001', url: 'https://pubmed.ncbi.nlm.nih.gov/11158037/' }],
    href: '/wind/guide/muscle',
  },
];

export const LONGEVITY_MYTHS: Myth[] = [
  {
    myth: 'Longevity is mostly in your genes.',
    fact: 'A large twin study found genes explain only about a quarter of the difference in how long people live. The rest comes from other factors, including how you live.',
    sources: [{ name: 'Danish twin study, 1996', url: 'https://pubmed.ncbi.nlm.nih.gov/8786073/' }],
    href: '/longevity/guide',
  },
  {
    myth: 'You need expensive supplements to age well.',
    fact: 'Start with the basics: movement, strength training, sleep, good food and not smoking. For preventing heart disease and cancer, there is not enough evidence that most supplements help healthy adults. Supplements for a proven deficiency are a different matter.',
    sources: [{ name: 'US Preventive Services Task Force, 2022', url: 'https://pubmed.ncbi.nlm.nih.gov/35727271/' }],
    href: '/longevity/guide/food',
  },
  {
    myth: 'Lifting weights after 40 is risky.',
    fact: 'Strength training is a very useful habit after 40 and is linked with a lower risk of early death. Combined with balance exercises, it probably helps prevent falls in older age. Start light and build up.',
    sources: [{ name: 'Muscle strengthening and health: meta-analysis, 2022', url: 'https://pubmed.ncbi.nlm.nih.gov/35228201/' }, { name: 'Cochrane review: exercise and falls, 2019', url: 'https://pubmed.ncbi.nlm.nih.gov/30703272/' }],
    href: '/longevity/guide/movement',
  },
  {
    myth: 'If you feel fine, you don’t need check-ups.',
    fact: 'High blood pressure and high cholesterol usually have no symptoms. South Asians face higher risk at younger ages and lower body weights, so regular checks matter.',
    sources: [{ name: 'WHO: Hypertension', url: 'https://www.who.int/news-room/fact-sheets/detail/hypertension' }, { name: 'NHS: High cholesterol', url: 'https://www.nhs.uk/conditions/high-cholesterol/' }, { name: 'Heart attacks in South Asians, 2007', url: 'https://pubmed.ncbi.nlm.nih.gov/17227980/' }, { name: 'WHO: body weight in Asian populations, 2004', url: 'https://pubmed.ncbi.nlm.nih.gov/14726171/' }],
    href: '/longevity/guide',
  },
  {
    myth: 'Herbal means harmless.',
    fact: 'Herbal medicines are not tested like standard medicines, some do not mix well with common drugs such as statins or diabetes medicines, and some Ayurvedic products have been found to contain lead, mercury or arsenic. Tell your doctor before taking any.',
    sources: [{ name: 'NHS: Herbal medicines', url: 'https://www.nhs.uk/conditions/herbal-medicines/' }, { name: 'Metals in Ayurvedic medicines, 2008', url: 'https://pubmed.ncbi.nlm.nih.gov/18728265/' }],
    href: '/longevity/guide/ayurveda',
  },
  {
    myth: 'Sleep is the first thing to cut when life gets busy.',
    fact: 'Adults need at least 7 hours. Regularly sleeping too little is linked with obesity, diabetes and high blood pressure. Sleep is a health habit, not a luxury.',
    sources: [{ name: 'US sleep societies’ recommendation, 2015', url: 'https://pubmed.ncbi.nlm.nih.gov/26039963/' }, { name: 'Short sleep and health: meta-analysis, 2017', url: 'https://pubmed.ncbi.nlm.nih.gov/27743803/' }],
    href: '/longevity/guide/sleep-rhythm',
  },
];

/**
 * Page copy, taken from the Across the Water raw materials pack.
 * Approved = one-pager copy (Oct 2026), proposition (approved by JP, 2 Oct),
 * price and promise (agreed with JP, Oct). Draft = About text.
 * `confirm` marks a fact or permission the pack says is still to check.
 */

export type Confirmable = { confirm?: string };

export const HOME = {
  headline: ["Win UK customers", "before you build a UK team."],
  standfirst:
    "Two senior Irish operators run your UK sales and marketing for six months, hire and train your first UK salesperson, then hand over.",
  forWho:
    "For owners and MDs of Irish B2B firms who already sell in the UK, but have no one senior winning new business there.",
  opener:
    "There are more Irish companies in the UK than most Irish MDs realise. Almost none of them are known.",
};

export const CHOICE = {
  title: "The choice most Irish firms face",
  options: [
    { option: "The MD sells from Dublin", line: "Growth depends on your time and flights.", ours: false },
    { option: "Hire a senior UK director", line: "Months to find. Costly if it fails.", ours: false },
    { option: "Our way: test first, then hire", line: "Your first hire joins a process that works.", ours: true },
  ],
};

export const STEPS_SHORT = [
  { step: "Check", when: "2 to 3 weeks", outcome: "A six-month plan and a go or no-go." },
  { step: "Build", when: "Months 1 to 3", outcome: "First UK sales meetings by month 3." },
  { step: "Run and hire", when: "Months 4 to 6", outcome: "Live UK deals and a trained salesperson." },
  { step: "Hand over", when: "Month 6 onwards", outcome: "A UK operation you own, and everything we built." },
];

export const STEPS_NOTE =
  "Patrick leads marketing, JP leads sales. Every stage ends with a review, and you can stop there.";

export const COST = {
  title: "What it costs",
  line: "Two senior people, sales and marketing, for less than the first-year cost of one senior UK hire.",
  points: [
    "Start with the UK Readiness Check, a short review with its own fixed fee. You can stop after it.",
    "Then six months, front-loaded: more of our time in months 1 to 3, less in months 4 to 6.",
    "We'll take you through the price on the free UK Readiness Review call.",
  ],
};

export const PEOPLE_SHORT = [
  { name: "JP Murphy", role: "Sales", line: "30 years in London. IBM, Getty Images, Kantar.", linkedin: "https://www.linkedin.com/in/johnpaul-jp-murphy/" },
  { name: "Patrick Lynch", role: "Marketing", line: "20 years in London. TalkTalk, Ocado, William Hill.", linkedin: "https://www.linkedin.com/in/patricklynch-cmo/" },
];

export const TRACK_RECORD: (Confirmable & { headline: string; client: string; line: string })[] = [
  {
    headline: "From zero",
    client: "Streem",
    line: "Launched an Australian platform in the UK from scratch, winning Schroders, AutoTrader and Chelsea FC.",
    confirm: "Streem's permission to be named",
  },
  {
    headline: "£2.2m",
    client: "CARMA",
    line: "UK pipeline built in five months, tested before the firm committed. First deal closed.",
    confirm: "CARMA's permission to be named with figures",
  },
  {
    headline: "3 clients",
    client: "Let's Talk Talent",
    line: "Took a UK firm into the UAE, reusing three-quarters of its UK material: 19 sales opportunities and three clients in nine months.",
    confirm: "LTT's permission to be named with figures",
  },
];

export const KEY_GAP_FIGURE = {
  figure: "38.3%",
  line: "of Irish founders name marketing and sales as their top skills gap. That is more than 2.5 times the next item.",
  source: "Scale Ireland, State of Start-ups 2026",
  url: "https://cdn.prod.website-files.com/60143b5fbd7810f8017304c7/698c7d7ae72fb7b630d16da0_2026%20Final%20State%20of%20Start-ups%20Survey%20.pdf",
};

/* ------------------------------------------------------------------ */
/* How it works                                                         */
/* ------------------------------------------------------------------ */

export const HOW = {
  intro: "A UK sales and marketing engine, built by people who've done it in London, for less than your first senior UK hire.",
  proposition:
    "We give Irish B2B firms a senior UK commercial team (brand, demand and sales) without the cost and risk of building one from scratch. We adapt what already works in Ireland for UK buyers, get you known and onto UK shortlists, and put in the sales process and people that turn that attention into revenue. Then we step back.",
};

export const FUNNEL = [
  {
    stage: "Awareness",
    job: "Get known by the right UK buyers",
    owner: "Patrick",
    gets: "UK positioning, brand adaptation, message architecture, channel plan, campaigns",
  },
  {
    stage: "Consideration",
    job: "Get shortlisted",
    owner: "Patrick",
    gets: "UK proof points and case stories, sales content, a website and collateral UK buyers find credible",
  },
  {
    stage: "Conversion",
    job: "Turn attention into revenue",
    owner: "JP",
    gets: "A sales process built for how UK buyers buy, qualification, pipeline and forecasting",
  },
  {
    stage: "Capability",
    job: "Make it last without us",
    owner: "JP",
    gets: "UK hiring profiles and sequence, recruitment support, onboarding playbook, pay structure",
  },
];

export const STEPS_FULL: (Confirmable & { title: string; when?: string; body: string })[] = [
  { title: "UK Readiness Review", body: "A free 30-minute call with both of us." },
  {
    title: "UK Readiness Check",
    when: "2 to 3 weeks",
    body: "A short, fixed-fee review of your proposition, materials, proof and sales set-up for the UK. You get a map of what to reuse, adapt and build, and a six-month plan.",
  },
  {
    title: "Build",
    when: "Months 1 to 3",
    body: "UK positioning and messaging, your existing materials adapted, first campaigns, and a sales process with clear qualification.",
  },
  {
    title: "Run and hire",
    when: "Months 4 to 6",
    body: "Campaigns running, first UK case stories captured, and your first UK salesperson hired against the playbook.",
  },
  {
    title: "Step back",
    when: "Month 6 onwards",
    body: "We hand over to your in-house team, with light-touch advice afterwards if you want it.",
  },
];

export const PRICE = {
  rate: "Six months, front-loaded: more of our time in months 1 to 3, less in months 4 to 6.",
  total: "Less than the first-year cost of one senior UK hire.",
  promise:
    "Your first qualified UK sales meetings, with people who fit your target profile, by month 3. We don't promise customers, and we'll be straight with you about that.",
  check: "The Readiness Check is priced on its own, so you can stop after it.",
};

export const NOT_REPLACE =
  "In time you'll still need at least one UK salesperson. We make sure they join a working process, with pipeline already in place.";

export const DIFFERENTIATOR =
  "We build the structure and strategy, hand it over, and step back. Fixed scope, no agency lock-in.";

/* ------------------------------------------------------------------ */
/* Why the UK                                                           */
/* ------------------------------------------------------------------ */

export const WHY = {
  intro:
    "Irish firms are committed to the UK. They name marketing and sales as their biggest gap. And the Irish market never asked them to build a demand engine that scales.",
  arguments: [
    {
      title: "A committed, spending market",
      big: "95%",
      body: "of Enterprise Ireland's UK-exporting clients call the UK critical or very important. Nearly two-thirds already have a physical UK presence.",
    },
    {
      title: "They name the gap themselves",
      big: "38.3%",
      body: "of founders of Irish scaling firms cite marketing and sales as their number one skills gap. That is more than 2.5 times the next item.",
    },
    {
      title: "Ireland never needed the machine",
      big: "27x",
      body: "Irish adspend is about 27 times smaller than the UK's, in an economy about 10 times smaller. Nobody builds a demand engine for a market they can cover with a spreadsheet.",
    },
    {
      title: "Selling there, but not known",
      big: "€73bn",
      body: "of Irish exports reach the UK each year, yet very few Irish brands are known there. That makes sense in commodity food. It doesn't in B2B software and services.",
    },
  ],
  reuse:
    "About three-quarters of what you've built in Ireland can work in the UK. We know which parts, we adapt the rest, and we build the one thing you can't bring with you: UK proof.",
  springboard:
    "Win Ireland and the UK under your own brand, profitably, then use that cash and proof to fund the next market.",
};

export const FIGURES = [
  {
    figure: "38.3% of Irish founders name marketing and sales as their top skills gap",
    sources: [{ label: "Scale Ireland, State of Start-ups 2026", url: KEY_GAP_FIGURE.url }],
  },
  {
    figure: "95% call the UK critical or very important; average confidence 7.8/10",
    sources: [
      {
        label: "Enterprise Ireland UK Market Sentiment Survey, Mar 2026",
        url: "https://www.enterprise-ireland.com/en/news/irish-enterprise-signals-deepening-uk-commitment",
      },
    ],
  },
  {
    figure: "€11.1bn of Enterprise Ireland client exports went to the UK in 2025 (+10%), from 2,100+ firms",
    sources: [
      {
        label: "Enterprise Ireland, Jun 2026",
        url: "https://www.enterprise-ireland.com/en/news/enterprise-ireland-trade-mission-arrives-in-manchester",
      },
    ],
  },
  {
    figure: "About 779 large enterprises in Ireland vs 8,335 in the UK",
    sources: [
      {
        label: "CSO",
        url: "https://www.cso.ie/en/releasesandpublications/ep/p-biisr/businessinireland2022summaryresults/",
      },
      {
        label: "DBT",
        url: "https://www.gov.uk/government/statistics/business-population-estimates-2025/business-population-estimates-for-the-uk-and-regions-2025-statistical-release",
      },
    ],
  },
  {
    figure: "Irish adspend €1.59bn vs UK £46.7bn",
    sources: [
      {
        label: "Core via AdWorld",
        url: "https://www.adworld.ie/2025/01/30/irish-advertising-market-to-grow-by-7-3-in-2025-according-to-core/",
      },
      {
        label: "AA/WARC",
        url: "https://adassoc.org.uk/our-work/aa-warc-updates-advertising-expenditure-report-to-capture-evolving-uk-media-landscape-and-records-46-7bn-media-investment-in-2025/",
      },
    ],
  },
  {
    figure: "London takes 71% of first European offices for sales-led expansions; Dublin 14%",
    sources: [
      {
        label: "Frontline Ventures, 2023",
        url: "https://frontline.vc/wp-content/uploads/2023/06/The-European-Expansion-Report-2023.pdf",
      },
    ],
  },
];

export const FIGURES_NOTE =
  "The adspend ratio is our arithmetic on the two published totals. Enterprise Ireland figures date from early 2026.";

export const FIT = {
  profile:
    "Irish-owned B2B firms with 20 to 200 staff. You already sell into the UK, with one or two UK sites and up to five people there, but growth has stalled.",
  sectors:
    "B2B SaaS, data, fintech and regtech, martech and adtech, healthtech selling to the NHS, and B2B professional and technical services.",
  moments: [
    "You're about to make your first UK commercial hire.",
    "You've raised funding with UK or international expansion in the plan.",
    "You're opening a UK office or buying a small UK company.",
    "You're joining an Enterprise Ireland trade mission.",
    "Your UK business has been flat for two years running.",
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                                */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  intro: "Two Irish operators who have spent their careers building commercial teams in London.",
  /** Draft, written for LinkedIn. Needs JP's sign-off before launch. */
  aboutText:
    "Across the Water helps Irish B2B software and services companies turn a UK foothold into a working UK commercial engine. Most Irish firms already sell into the UK, but few are known there. We build the brand, demand and sales process that gets you onto UK shortlists, run it with you until it's producing meetings, help you hire the people to keep it going, and then step back. You get two senior operators who have built commercial teams in London (Ocado, TalkTalk, IBM, Getty Images, Kantar), for less than the cost of your first senior UK hire. We start with a UK Readiness Check, a short fixed-fee review of where you stand and what it would take.",
  together:
    "We met through The Founders Network. Patrick owns the top of the funnel and JP the bottom. JP brings overseas firms into the UK (Streem from Australia, CARMA from Dubai); Patrick takes UK businesses out to new markets. Between us, we've worked both directions across a border.",
  irish:
    "We're Irish, and we've each spent more than twenty years selling in the UK. We know the gap between how you pitch in Dublin and how you need to pitch in Birmingham, because we've been on both sides of it.",
};

export const PATRICK = {
  name: "Patrick Lynch",
  role: "Marketing",
  linkedin: "https://www.linkedin.com/in/patricklynch-cmo/",
  bullets: [
    { text: "Founder of broden.ai, a fractional CMO and growth marketing consultancy. Based in Teddington, South West London." },
    { text: "20+ years in digital marketing across ecommerce, fintech, SaaS and telecoms, including Ocado, TalkTalk, William Hill and WorldRemit." },
    {
      text: "At TalkTalk he sat on the senior management team and the UK commercial leadership team, and helped grow online from 10% to 50% of group sales.",
      confirm: "TalkTalk figure: 10% to 50% of group sales, or 75% with 36% lower cost",
    },
    { text: "International work: LTT's launch in the UAE, TeachBack across MENA and APAC, WorldRemit in the US, Canada and Australia, William Hill's US expansion, IxDF's global growth." },
  ] as (Confirmable & { text: string })[],
  photoConfirm: "Patrick's headshot",
};

export const JP = {
  name: "JP Murphy",
  role: "Sales",
  linkedin: "https://www.linkedin.com/in/johnpaul-jp-murphy/",
  bullets: [
    { text: "Sales, 30 years in London. Based in Canary Wharf. Background at IBM, Getty Images and Kantar." },
    {
      text: "Launched Streem, an Australian platform, in the UK from zero, winning Schroders, AutoTrader and Chelsea FC.",
      confirm: "Streem's permission to be named",
    },
    {
      text: "Built £2.2m of UK pipeline for CARMA in five months, tested before the firm invested, and closed the first deal.",
      confirm: "CARMA's permission to be named with figures",
    },
  ] as (Confirmable & { text: string })[],
  bioConfirm: "JP's longer bio wording",
  photoConfirm: "JP's headshot",
};

/* ------------------------------------------------------------------ */
/* Proof                                                                */
/* ------------------------------------------------------------------ */

export const PROOF_INTRO =
  "Work we've each led: overseas firms launched into the UK, UK firms taken into new markets, and some of the UK's best-known consumer brands.";

export const PROOF_STATS: (Confirmable & { big: string; line: string })[] = [
  { big: "£2.2m", line: "UK pipeline for CARMA in five months", confirm: "CARMA's permission to be named with figures" },
  { big: "5x", line: "teachers supported by TeachBack in under a year", confirm: "TeachBack's OK to publish" },
  { big: "3 clients", line: "and 19 sales opportunities for LTT in the UAE in nine months", confirm: "LTT's permission to be named with figures" },
  { big: "10% to 50%", line: "online share of TalkTalk group sales", confirm: "TalkTalk figure: 10% to 50% of group sales, or 75% with 36% lower cost" },
];

export const CASES: (Confirmable & {
  title: string;
  client: string;
  who: "Patrick" | "JP";
  headline?: string;
  action: string;
  result?: string;
})[] = [
  {
    client: "CARMA",
    title: "Tested before the firm invested",
    who: "JP",
    headline: "£2.2m",
    action: "Built UK pipeline for CARMA, proving the market before the firm committed to it.",
    result: "£2.2m of UK pipeline in five months, and the first deal closed.",
    confirm: "CARMA's permission to be named with figures",
  },
  {
    client: "Streem",
    title: "Launched in the UK from zero",
    who: "JP",
    headline: "From zero",
    action: "Launched an Australian platform in the UK with no existing customers.",
    result: "Won Schroders, AutoTrader and Chelsea FC.",
    confirm: "Streem's permission to be named",
  },
  {
    client: "Let's Talk Talent",
    title: "UK growth, then the UAE",
    who: "Patrick",
    headline: "+20%",
    action:
      "Realigned the marketing proposition with business goals, focused spend on the channels that reach ideal customers, and replaced agency resource. Then launched in the UAE, reusing 32 of its 42 UK content assets.",
    result:
      "UK revenue grew 20%. The UAE launch produced 19 sales opportunities and 3 clients in nine months, despite two to three months of lockdown.",
    confirm: "LTT's permission to be named with figures",
  },
  {
    client: "TeachBack",
    title: "One proposition, many markets",
    who: "Patrick",
    headline: "5x",
    action: "Built the marketing to bring UK teachers home from international schools across MENA and APAC.",
    result: "Teachers supported grew fivefold in under a year.",
    confirm: "TeachBack's OK to publish",
  },
  {
    client: "TalkTalk",
    title: "Performance marketing at scale",
    who: "Patrick",
    action: "Ran performance marketing for a £1.3bn UK consumer business, on the senior management team.",
    result: "Helped grow online from 10% to 50% of group sales.",
    confirm: "TalkTalk figure: 10% to 50% of group sales, or 75% with 36% lower cost",
  },
  {
    client: "William Hill",
    title: "Backing a US launch from London",
    who: "Patrick",
    action:
      "As US states opened to sports betting, supported the new US team from London with playbooks, CRM, analytics and campaign support.",
  },
  {
    client: "IxDF",
    title: "Build the function, then fill it",
    who: "Patrick",
    action: "Set the global growth strategy with the founders, then hired the specialists to run it.",
  },
];

export const TESTIMONIALS: (Confirmable & { quote: string; who: string; role: string })[] = [
  {
    quote:
      "helped us move from a strategy that wasn't delivering to one that is now generating real results, leads and bottom line impact",
    who: "Craig Howells",
    role: "Sales & Operations Director, Let's Talk Talent",
    confirm: "Craig Howells' permission to be quoted",
  },
  {
    quote:
      "quickly got under the skin of our brand, brought clarity to our marketing strategy, and gave us tangible ways to drive growth",
    who: "Jo Taylor",
    role: "MD, Let's Talk Talent",
    confirm: "Jo Taylor's permission to be quoted",
  },
  {
    quote:
      "They haven't just helped shape our brand; they have reshaped how we operate and our direction of growth",
    who: "Hermione Thomas",
    role: "TeachBack",
    confirm: "Hermione Thomas' permission to be quoted",
  },
  {
    quote: "relentlessly KPI and analytics driven, a strong people leader, and always putting the customer first",
    who: "Olivia Streatfeild",
    role: "Managed Patrick at TalkTalk",
    confirm: "Olivia Streatfeild's permission to be quoted",
  },
];

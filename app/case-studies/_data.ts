export interface CaseStudy {
  slug: string;
  brand: string;
  hero: {
    title: string;
    highlightWord: string;
    subtitle: string;
  };
  results: {
    metrics: { value: string; label: string }[];
    summary: string;
  };
  problem: {
    headline: string;
    intro: string;
    issues: string[];
    result: string;
  };
  approach: {
    headline: string;
    steps: { title: string; description: string }[];
  };
  whatChanged: {
    before: string[];
    after: string[];
    summary: string;
  };
  insights: { title: string; description: string }[];
  listingMetric: string;
  listingTitle: string;
  listingDescription: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "bose-roas-optimization",
    brand: "Bose",
    hero: {
      title: "How context optimization increased Bose ROAS by",
      highlightWord: "24%",
      subtitle:
        "Predictive creative analysis revealed why high CTR wasn't driving conversions, and how contextual optimization improved performance across retailers.",
    },
    results: {
      metrics: [
        { value: "+24%", label: "Increase in Return on Ad Spend" },
        { value: "100+", label: "Ad visuals analyzed" },
        { value: "3", label: "Major online retailers optimized" },
      ],
      summary:
        "Performance improved within the first campaign cycle after contextual creative adjustments.",
    },
    problem: {
      headline: "High clicks, low sales.",
      intro:
        "Bose's digital campaigns were optimized using surface metrics like CTR, but high engagement wasn't translating into purchases. Mobile ads generated clicks. Conversions happened elsewhere.",
      issues: [
        "CTR used as proxy for purchase intent",
        "Mobile clicks, desktop conversions mismatch",
        "Same creative used across different buying contexts",
        "No visibility into how visuals performed across the shopper journey",
      ],
      result:
        "Budget was being allocated to high-click placements that weren't driving revenue.",
    },
    approach: {
      headline: "Four steps, one campaign cycle.",
      steps: [
        {
          title: "Mapped the shopper journey",
          description:
            "Identified how users moved from discovery to purchase across devices and platforms.",
        },
        {
          title: "Analyzed creative performance by context",
          description:
            "Evaluated visual attention, messaging clarity, and CTA placement across 100+ creatives.",
        },
        {
          title: "Optimized creative by placement",
          description:
            "Adjusted message hierarchy and CTA intensity based on where and how users encountered each ad.",
        },
        {
          title: "Built reusable performance guidelines",
          description:
            "Created a framework for future campaigns based on contextual performance data.",
        },
      ],
    },
    whatChanged: {
      before: [
        "Mobile creatives optimized for clicks, not purchases",
        "Same messaging used across all placements",
        "Visual hierarchy not aligned with purchase intent",
      ],
      after: [
        "Creative structure aligned with user intent by platform",
        "Messaging adapted to discovery vs purchase environments",
        "Weak visuals removed before deployment",
        "CTA hierarchy tailored to context",
      ],
      summary:
        "This shift reduced wasted spend and improved conversion efficiency.",
    },
    insights: [
      {
        title: "High CTR doesn't guarantee conversions",
        description:
          "Engagement without purchase intent can distort performance metrics.",
      },
      {
        title: "Context determines performance",
        description:
          "Creative effectiveness changes based on platform, device, and stage of journey.",
      },
      {
        title: "Visual hierarchy drives action",
        description:
          "When key elements aren't seen in the right order, conversion drops.",
      },
      {
        title: "Pre-launch analysis reduces wasted spend",
        description:
          "Predicting performance before deployment improves efficiency immediately.",
      },
    ],
    listingMetric: "+24% ROAS",
    listingTitle: "Bose: Context Optimization",
    listingDescription:
      "After repositioning creative for contextual relevance across 3 major retailers.",
  },
  {
    slug: "lux-sales-optimization",
    brand: "Lux",
    hero: {
      title: "How context and creative clarity increased Lux sales by",
      highlightWord: "86%",
      subtitle:
        "Behavior-led creative optimization across in-store digital screens revealed how visual simplicity, ingredient recognition, and shopper context directly impact sales.",
    },
    results: {
      metrics: [
        { value: "+86%", label: "Lift in Lux brand sales" },
        { value: "+56%", label: "Increase in Botanicals range sales" },
        { value: "+10%", label: "Increase in relevant views" },
      ],
      summary:
        "Clearer visuals and context-aligned messaging improved both attention and purchase correlation within the first campaign cycle.",
    },
    problem: {
      headline: "Seen, but not bought.",
      intro:
        "Lux's digital screen campaign generated visibility but lacked clarity on what actually drove purchase. In-store environments are fast-moving and cognitively demanding. Complex visuals and unfamiliar ingredients reduced message absorption and conversion.",
      issues: [
        "Busy layouts diluted product message",
        "Multiple variants competing for attention",
        "Unfamiliar ingredients reduced relevance",
        "No clear CTA or purchase trigger",
        "Different store zones influenced attention differently",
      ],
      result:
        "Attention didn't consistently translate into purchase.",
    },
    approach: {
      headline: "Four steps, one campaign cycle.",
      steps: [
        {
          title: "Mapped shopper zones",
          description:
            "Analyzed transition, impulse, and destination zones to understand attention windows and purchase behavior.",
        },
        {
          title: "Evaluated creative clarity",
          description:
            "Assessed ingredient recognition, visual hierarchy, and message simplicity across campaign variants.",
        },
        {
          title: "Correlated ad exposure with sales",
          description:
            "Linked screen presence with EPOS sales data to measure real commercial impact.",
        },
        {
          title: "Defined optimization guidelines",
          description:
            "Built clear creative rules to improve relevance, clarity, and purchase intent across future campaigns.",
        },
      ],
    },
    whatChanged: {
      before: [
        "Multiple products and ingredients shown at once",
        "Busy visuals reduced comprehension",
        "Weak or absent call-to-action",
        "Same creative across different store contexts",
      ],
      after: [
        "Single hero ingredient and variant per creative",
        "Simplified message hierarchy",
        "Clear visual focus and product benefit",
        "Context-aligned messaging by store type and zone",
      ],
      summary:
        "Stronger attention, clearer understanding, and higher purchase correlation.",
    },
    insights: [
      {
        title: "Clarity drives conversion",
        description:
          "Simple visuals with one focal point outperform crowded layouts.",
      },
      {
        title: "Familiarity increases relevance",
        description:
          "Recognizable ingredients improve engagement and trust.",
      },
      {
        title: "Context shapes effectiveness",
        description:
          "Performance differs significantly between store types and shopper zones.",
      },
      {
        title: "Pre-launch creative validation improves outcomes",
        description:
          "Identifying weak visuals early prevents wasted media exposure.",
      },
    ],
    listingMetric: "+86% Sales",
    listingTitle: "Lux: Creative Clarity",
    listingDescription:
      "After aligning visual simplicity and shopper context across in-store digital screens.",
  },
  {
    slug: "spinneys-in-store-engagement",
    brand: "Spinneys",
    hero: {
      title: "How behavioral context optimization increased in-store engagement",
      highlightWord: "4.5×",
      subtitle:
        "Digital screen placement, timing, and creative clarity were optimized using behavioral analytics, turning passive visibility into measurable shopper engagement.",
    },
    results: {
      metrics: [
        { value: "4.5×", label: "Increase in relevant views" },
        { value: "1.8×", label: "Increase in screen detections" },
        { value: "+48%", label: "Optimized relevant view rate" },
      ],
      summary:
        "Behavior-led adjustments transformed in-store screens from passive media into active engagement drivers.",
    },
    problem: {
      headline: "High exposure, low engagement.",
      intro:
        "Spinneys deployed entrance digital screens across stores but engagement remained below network benchmarks. High ad volume didn't translate into meaningful attention or shopper action.",
      issues: [
        "Screens positioned too close to entrance flow",
        "Low dwell time reduced message absorption",
        "Busy visuals diluted message clarity",
        "Content not aligned with shopper intent",
        "Timing ignored daypart behavior",
      ],
      result:
        "High exposure but low meaningful engagement.",
    },
    approach: {
      headline: "Four steps across 1.2M+ ad plays.",
      steps: [
        {
          title: "Mapped shopper zones",
          description:
            "Defined transition, impulse, and destination zones to understand attention windows.",
        },
        {
          title: "Measured screen performance",
          description:
            "Tracked detections, views, and relevant views across 1.2M+ ad plays.",
        },
        {
          title: "Optimized creative clarity",
          description:
            "Simplified visuals and aligned messaging with shopper mindset.",
        },
        {
          title: "Aligned timing with intent",
          description:
            "Adjusted content to match morning, lunch, and evening shopping behavior.",
        },
      ],
    },
    whatChanged: {
      before: [
        "Screens too close to entrance flow",
        "Low contrast visuals",
        "No clear message hierarchy",
        "Content not aligned with time of day",
      ],
      after: [
        "Screen placement adjusted for dwell time",
        "Simplified visuals with stronger contrast",
        "Clearer product and offer messaging",
        "Daypart-aligned content scheduling",
      ],
      summary:
        "More attention, stronger relevance, and higher engagement with in-store media.",
    },
    insights: [
      {
        title: "Visibility alone doesn't drive engagement",
        description:
          "Placement and context determine whether content is actually seen.",
      },
      {
        title: "Creative clarity improves recall",
        description:
          "Simple, focused visuals outperform crowded layouts.",
      },
      {
        title: "Timing shapes relevance",
        description:
          "Content aligned with shopper missions performs significantly better.",
      },
      {
        title: "Behavioral context drives conversion potential",
        description:
          "When placement, message, and timing align, attention becomes action.",
      },
    ],
    listingMetric: "4.5× Engagement",
    listingTitle: "Spinneys: In-Store Optimization",
    listingDescription:
      "After optimizing screen placement, creative clarity, and daypart timing across stores.",
  },
  {
    slug: "american-greetings-holiday-roas",
    brand: "American Greetings",
    hero: {
      title: "How zone-based creative optimization increased holiday ROAS up to",
      highlightWord: "3×",
      subtitle:
        "By simplifying visuals and aligning messaging to shopper mindset, American Greetings built a scalable creative playbook that improved salience, clarity, and conversion across retail placements.",
    },
    results: {
      metrics: [
        { value: "3×", label: "Increase in Target digital ROAS" },
        { value: "+37%", label: "Uplift in Target promotional ROAS" },
        { value: "+8%", label: "Improvement in Walmart in-aisle ROAS" },
      ],
      summary:
        "Simplified visuals and context-aligned messaging improved clarity, increased salience, and drove stronger purchase action across seasonal campaigns.",
    },
    problem: {
      headline: "Strong visibility, uneven conversion.",
      intro:
        "Holiday creatives were visually strong but lacked clarity and hierarchy across different shopper environments. Multiple messages, low contrast, and competing elements slowed decision-making and reduced conversion.",
      issues: [
        "Crowded layouts diluted key messages",
        "Weak contrast reduced visual salience",
        "Small logos and hashtags distracted attention",
        "Same creative used across different shopper zones",
        "No consistent message hierarchy",
      ],
      result:
        "Strong visibility but inconsistent conversion performance.",
    },
    approach: {
      headline: "Four steps to a reusable playbook.",
      steps: [
        {
          title: "Benchmarked and diagnosed creative",
          description:
            "Analyzed 50+ assets across transition, impulse, and destination zones.",
        },
        {
          title: "Built a shopper-zone playbook",
          description:
            "Defined clear rules for message hierarchy, contrast, and focal points per zone.",
        },
        {
          title: "Simplified and standardized layouts",
          description:
            "Reduced clutter, prioritized offers, and improved readability.",
        },
        {
          title: "Created scalable templates",
          description:
            "Developed reusable retailer-specific creative templates for future campaigns.",
        },
      ],
    },
    whatChanged: {
      before: [
        "Multiple competing messages per creative",
        "Low contrast and busy layouts",
        "Small secondary elements distracting attention",
        "Same structure across all placements",
      ],
      after: [
        "One primary message per creative",
        "High contrast and stronger negative space",
        "Clear focal point and CTA hierarchy",
        "Zone-specific creative structure",
        "Reusable templates for consistency",
      ],
      summary:
        "Faster comprehension, stronger attention, and improved conversion performance across retailers.",
    },
    insights: [
      {
        title: "Clarity drives conversion",
        description:
          "One strong message outperforms multiple competing elements.",
      },
      {
        title: "Design must match shopper mindset",
        description:
          "Different zones require different message intensity and structure.",
      },
      {
        title: "Contrast and negative space improve salience",
        description:
          "Simple, high-contrast layouts capture attention faster.",
      },
      {
        title: "Pre-launch validation scales performance",
        description:
          "Standardized creative rules improve efficiency across campaigns.",
      },
    ],
    listingMetric: "3× ROAS",
    listingTitle: "American Greetings: Holiday Optimization",
    listingDescription:
      "After simplifying visuals and aligning creative to shopper zones across Target and Walmart.",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

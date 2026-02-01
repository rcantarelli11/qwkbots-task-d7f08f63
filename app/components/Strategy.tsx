"use client";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const phases = [
  {
    id: "foundation",
    title: "Phase 1 — Foundation (Weeks 1-4)",
    color: "#22c55e",
    sections: [
      {
        heading: "Brand Positioning & Story",
        items: [
          "Define your ONE differentiator — ingredient transparency, dosing honesty, founder story, or underserved niche (e.g. adaptogens for shift workers).",
          "Write a brand manifesto (200 words) that answers: Why does this brand NEED to exist?",
          "Create a founder-face brand. People buy supplements from people they trust, not logos.",
          "Build a 'Why We're Different' comparison page showing your formula vs. big-box competitors (ingredient sources, third-party testing, no proprietary blends).",
        ],
      },
      {
        heading: "Website (Shopify / Low-cost Stack)",
        items: [
          "Use Shopify Starter ($5/mo) or a free theme. No custom dev needed yet.",
          "Homepage must answer in 5 seconds: What is it? Who is it for? Why should I trust you?",
          "Product pages: ingredient breakdowns, dosage rationale, clinical references, real photos (not stock).",
          "Add a quiz funnel ('Find Your Stack') — use Octane AI free tier or Typeform → captures emails + personalizes recommendations.",
          "Install Klaviyo (free up to 250 contacts) for email flows on day one.",
        ],
      },
      {
        heading: "Organic SEO Content Base",
        items: [
          "Launch a blog with 8-12 long-form articles (1,500-2,500 words) targeting low-competition long-tail keywords.",
          "Example topics: 'best magnesium for sleep 2025', 'ashwagandha dosage guide', 'creatine for women over 40'.",
          "Use free tools: Ubersuggest (3 free searches/day), Google autocomplete, AnswerThePublic.",
          "Each article funnels to product with a contextual CTA — not a banner ad, an in-line recommendation.",
          "Create a 'Research & Science' hub page linking all studies behind your formulas.",
        ],
      },
    ],
  },
  {
    id: "traction",
    title: "Phase 2 — Organic Traction (Weeks 5-12)",
    color: "#3b82f6",
    sections: [
      {
        heading: "Content Engine (TikTok + Instagram Reels + YouTube Shorts)",
        items: [
          "Post 5-7x/week on TikTok, cross-post to Reels and Shorts. This is your #1 free distribution channel.",
          "Content pillars: (1) Myth-busting ('Your multivitamin is lying to you'), (2) Ingredient deep-dives, (3) Founder behind-the-scenes, (4) Customer transformations, (5) 'What I take & why' daily stack videos.",
          "Use trending audio + hook-first format. First 1.5 seconds = scroll-stopper.",
          "Film in batches: 1 afternoon = 2 weeks of content. Use CapCut (free) for editing.",
          "Engage 30 min/day: comment on competitor posts, reply to every comment on yours, stitch/duet relevant creators.",
        ],
      },
      {
        heading: "Community-Led Growth",
        items: [
          "Launch a free community (Discord, Facebook Group, or Circle). Name it around the lifestyle, not the brand.",
          "Example: 'The Optimization Lab' not 'BrandName Community'.",
          "Weekly live Q&As with the founder on Instagram or TikTok Live — builds trust at scale.",
          "User-generated content program: send free product to 20-30 micro-creators (1K-10K followers) per month in exchange for honest reviews.",
          "Create a referral program: give customers a unique link → they get $5 off next order for every friend who buys. Use ReferralCandy free tier or Shopify's built-in.",
        ],
      },
      {
        heading: "Reddit & Forum Strategy",
        items: [
          "Identify 5-10 relevant subreddits (r/supplements, r/nootropics, r/fitness, niche ones like r/PCOS, r/sleephacks).",
          "Do NOT shill. Become a genuinely helpful member. Answer questions, share knowledge for 2-4 weeks before any brand mention.",
          "When appropriate, mention your product as ONE option among several. Authenticity = upvotes = traffic.",
          "Create a detailed post about your formulation process — Reddit loves transparency.",
          "Monitor brand mentions with Google Alerts (free) and respond to every mention.",
        ],
      },
      {
        heading: "Email Marketing (The Money Engine)",
        items: [
          "Welcome sequence (5 emails): Brand story → Education → Social proof → Offer → Urgency.",
          "Post-purchase sequence: Order confirmation → Dosage guide → Day 7 check-in → Day 21 'feeling it yet?' → Day 28 reorder reminder.",
          "Weekly newsletter: 80% value (tips, research, recipes) / 20% product. Build the habit of opening your emails.",
          "Abandoned cart: 3-email sequence. Email 1 (1hr): 'You left something behind.' Email 2 (24hr): Education about the product. Email 3 (48hr): Small incentive (free shipping, not a discount).",
          "Collect SMS consent alongside email (use Klaviyo SMS or Postscript free tier).",
        ],
      },
    ],
  },
  {
    id: "scale",
    title: "Phase 3 — Scale Without Ads (Months 3-6)",
    color: "#a855f7",
    sections: [
      {
        heading: "Micro-Influencer Affiliate Program",
        items: [
          "Recruit 50-100 micro-influencers (1K-50K followers) on an affiliate model: 15-25% commission, zero upfront cost.",
          "Target: fitness coaches, nutritionists, wellness podcasters, mommy bloggers, biohackers.",
          "Give each a unique discount code (10% off) + affiliate link. Track with Shopify Collabs (free) or GoAffPro.",
          "Send a 'creator kit': free product + brand one-pager + content ideas + talking points. Make it EASY for them to post.",
          "Top performers get upgraded: higher commission, exclusive products, co-branded content.",
        ],
      },
      {
        heading: "Podcast Guesting (Free PR)",
        items: [
          "Founder goes on 2-4 podcasts per month. Target health, wellness, entrepreneur, and biohacking podcasts.",
          "Use Podmatch.com (free tier) and cold DM hosts on Twitter/Instagram.",
          "Pitch angle: NOT 'buy my supplement.' Instead: 'The supplement industry is broken — here's what consumers don't know.'",
          "Create a one-page media kit with talking points, bio, and headshot.",
          "Every podcast appearance = backlink (SEO) + warm traffic + credibility.",
        ],
      },
      {
        heading: "Strategic Partnerships & Bundles",
        items: [
          "Partner with complementary DTC brands (protein bars, fitness apps, meal prep services) for cross-promotions.",
          "Co-create bundles: 'Morning Routine Kit' (your supplement + partner's coffee + partner's journal).",
          "Newsletter swaps: you feature their product to your list, they feature yours. Zero cost, mutual benefit.",
          "Local gym partnerships: provide samples for gym bags, offer member-exclusive discounts.",
          "Approach corporate wellness programs — sell in bulk at a discount for employee benefits.",
        ],
      },
      {
        heading: "Subscription & Retention",
        items: [
          "Launch subscribe-and-save: 15-20% off monthly subscription. This is your LTV multiplier.",
          "Subscription perks: early access to new products, exclusive content, free gifts at 3/6/12 month marks.",
          "Send a handwritten note (or printed-to-look-handwritten) in first orders. Personal touch = word of mouth.",
          "Track NPS (Net Promoter Score) via post-purchase survey. Promoters (9-10) get auto-invited to referral program.",
          "Build a 'VIP' tier for customers who spend $200+: private Slack channel, direct line to founder, product input.",
        ],
      },
    ],
  },
  {
    id: "amplify",
    title: "Phase 4 — Amplify (Months 6-12)",
    color: "#f59e0b",
    sections: [
      {
        heading: "SEO Flywheel",
        items: [
          "By now you should have 30-50 blog posts. Double down on what ranks (check Google Search Console — free).",
          "Build backlinks through: podcast appearances, guest posts on health blogs, HARO (Help A Reporter Out) responses.",
          "Create 'best of' and comparison content that captures high-intent search traffic.",
          "Launch a free tool or calculator ('Protein Intake Calculator', 'Supplement Stack Builder') to earn links naturally.",
          "Target featured snippets: format content with clear Q&A structure, tables, and numbered lists.",
        ],
      },
      {
        heading: "User-Generated Content Flywheel",
        items: [
          "Run a monthly 'Transformation Tuesday' or '30-Day Challenge' on social — encourages organic UGC.",
          "Repost customer content (with permission) as your primary social content. Authentic > polished.",
          "Create a branded hashtag and incentivize usage: monthly giveaway for best post using the hashtag.",
          "Build a Wall of Love on your website — rotating testimonials, video reviews, social proof.",
          "License top UGC for future paid ads when budget allows (you'll have a library of proven creative).",
        ],
      },
      {
        heading: "Retail & Marketplace Expansion",
        items: [
          "Launch on Amazon — use organic reviews + SEO expertise from your DTC site to rank.",
          "Apply to Faire or Bulletin for indie retail distribution (yoga studios, boutique gyms, co-ops).",
          "Approach local Whole Foods / Sprouts for regional placement (start with one region).",
          "Create a wholesale price sheet and B2B landing page for inbound retail inquiries.",
          "Use DTC site as the 'premium' channel (exclusive bundles, best price) and Amazon/retail for discovery.",
        ],
      },
      {
        heading: "Reinvest Playbook",
        items: [
          "Once revenue hits $10K-20K/month, allocate 10-15% to paid acquisition.",
          "Start with retargeting only (Meta pixel, warm audiences). Cheapest ROAS in paid ads.",
          "Use UGC content (already created) as ad creative — proven organic performers → best ad performers.",
          "Scale winning creators into paid partnerships ($200-500/video) instead of broad influencer deals.",
          "Always maintain organic as 60-70% of revenue. Paid amplifies organic; it doesn't replace it.",
        ],
      },
    ],
  },
];

const kpis = [
  { metric: "Email List Size", m1: "500", m3: "2,500", m6: "8,000", m12: "25,000+" },
  { metric: "Monthly Organic Traffic", m1: "500", m3: "5,000", m6: "20,000", m12: "60,000+" },
  { metric: "TikTok Followers", m1: "500", m3: "5,000", m6: "20,000", m12: "50,000+" },
  { metric: "Monthly Revenue", m1: "$1-3K", m3: "$5-10K", m6: "$15-30K", m12: "$50-100K+" },
  { metric: "Subscription Rate", m1: "10%", m3: "20%", m6: "30%", m12: "40%+" },
  { metric: "Affiliate Partners", m1: "5", m3: "30", m6: "75", m12: "150+" },
  { metric: "CAC (Blended)", m1: "$0*", m3: "$5-8", m6: "$8-12", m12: "$12-18" },
];

const weeklySchedule = [
  { day: "Monday", tasks: "Film 3-4 short-form videos • Write 1 blog post outline • Schedule week's email" },
  { day: "Tuesday", tasks: "Edit & schedule videos • Community engagement (30 min) • Respond to DMs & comments" },
  { day: "Wednesday", tasks: "Publish blog post • Reddit engagement (20 min) • Outreach to 5 micro-influencers" },
  { day: "Thursday", tasks: "Instagram/TikTok Live Q&A • Email newsletter draft • Review analytics" },
  { day: "Friday", tasks: "Podcast outreach (3 pitches) • UGC review & repost • Partnership development" },
  { day: "Saturday", tasks: "Batch content for next week • Community engagement • Test new content formats" },
  { day: "Sunday", tasks: "Weekly metrics review • Plan next week's content calendar • Rest & recharge" },
];

const tools = [
  { name: "Shopify Starter", cost: "$5/mo", use: "Storefront & checkout" },
  { name: "Klaviyo", cost: "Free <250", use: "Email & SMS automation" },
  { name: "Canva", cost: "Free", use: "Graphics & thumbnails" },
  { name: "CapCut", cost: "Free", use: "Video editing" },
  { name: "Google Search Console", cost: "Free", use: "SEO tracking" },
  { name: "Ubersuggest", cost: "Free (3/day)", use: "Keyword research" },
  { name: "Shopify Collabs", cost: "Free", use: "Affiliate management" },
  { name: "Typeform", cost: "Free tier", use: "Quiz funnel" },
  { name: "Podmatch", cost: "Free tier", use: "Podcast booking" },
  { name: "Google Alerts", cost: "Free", use: "Brand monitoring" },
  { name: "Notion", cost: "Free", use: "Content calendar & SOPs" },
  { name: "Buffer", cost: "Free (3 channels)", use: "Social scheduling" },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export function Strategy() {
  const [openPhase, setOpenPhase] = useState<string>("foundation");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="text-center mb-16">
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">QwkBots Delivery</p>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          <span className="gradient-text">Go-To-Market Strategy</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          DTC Supplement Brand — Zero-Budget Playbook to $100K/mo
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <span className="phase-badge" style={{ background: "#22c55e22", color: "#22c55e" }}>Organic-First</span>
          <span className="phase-badge" style={{ background: "#3b82f622", color: "#3b82f6" }}>Community-Led</span>
          <span className="phase-badge" style={{ background: "#a855f722", color: "#a855f7" }}>Content-Driven</span>
          <span className="phase-badge" style={{ background: "#f59e0b22", color: "#f59e0b" }}>$0 Ad Spend</span>
        </div>
      </header>

      {/* Executive Summary */}
      <section className="card mb-10">
        <h2 className="text-2xl font-bold mb-4">📋 Executive Summary</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          This is a 12-month GTM playbook designed for a DTC supplement brand with near-zero paid ad budget.
          The strategy relies on <strong className="text-white">organic content, community building, micro-influencer affiliates,
          and SEO</strong> to drive sustainable growth. The goal is to reach <strong className="text-white">$50-100K/month in revenue</strong> within
          12 months without dependency on paid acquisition.
        </p>
        <p className="text-gray-300 leading-relaxed">
          <strong className="text-white">Core thesis:</strong> In supplements, trust = revenue. Every tactic below is designed to build trust
          at scale through transparency, education, and authentic community — the three things money can&apos;t buy
          and incumbents can&apos;t copy.
        </p>
      </section>

      {/* Phase Cards */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">🗺️ The 4-Phase Playbook</h2>
        <div className="space-y-4">
          {phases.map((phase) => (
            <div key={phase.id} className="card" style={{ borderLeftWidth: 4, borderLeftColor: phase.color }}>
              <button
                className="w-full text-left flex items-center justify-between"
                onClick={() => setOpenPhase(openPhase === phase.id ? "" : phase.id)}
              >
                <h3 className="text-xl font-semibold">{phase.title}</h3>
                <span className="text-2xl text-gray-500">{openPhase === phase.id ? "−" : "+"}</span>
              </button>

              {openPhase === phase.id && (
                <div className="mt-6 space-y-8">
                  {phase.sections.map((section) => (
                    <div key={section.heading}>
                      <h4 className="text-lg font-semibold mb-3" style={{ color: phase.color }}>
                        {section.heading}
                      </h4>
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex gap-3 text-gray-300">
                            <span className="text-gray-600 select-none">▸</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* KPIs Table */}
      <section className="card mb-10">
        <h2 className="text-2xl font-bold mb-6">📊 KPI Targets & Milestones</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="pb-3 pr-4 text-gray-400">Metric</th>
                <th className="pb-3 pr-4 text-gray-400">Month 1</th>
                <th className="pb-3 pr-4 text-gray-400">Month 3</th>
                <th className="pb-3 pr-4 text-gray-400">Month 6</th>
                <th className="pb-3 text-gray-400">Month 12</th>
              </tr>
            </thead>
            <tbody>
              {kpis.map((row) => (
                <tr key={row.metric} className="border-b border-gray-800/50">
                  <td className="py-3 pr-4 font-medium text-white">{row.metric}</td>
                  <td className="py-3 pr-4 text-gray-400">{row.m1}</td>
                  <td className="py-3 pr-4 text-gray-400">{row.m3}</td>
                  <td className="py-3 pr-4 text-gray-400">{row.m6}</td>
                  <td className="py-3 text-green-400 font-semibold">{row.m12}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-600 mt-3">* $0 CAC in month 1 assumes all organic/earned channels</p>
      </section>

      {/* Weekly Schedule */}
      <section className="card mb-10">
        <h2 className="text-2xl font-bold mb-6">📅 Founder&apos;s Weekly Schedule</h2>
        <p className="text-gray-400 mb-4 text-sm">~15-20 hours/week of marketing work. This is the minimum viable effort.</p>
        <div className="space-y-3">
          {weeklySchedule.map((day) => (
            <div key={day.day} className="flex gap-4 text-sm">
              <span className="w-24 shrink-0 font-semibold text-blue-400">{day.day}</span>
              <span className="text-gray-300">{day.tasks}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="card mb-10">
        <h2 className="text-2xl font-bold mb-6">🛠️ Zero-Budget Tech Stack</h2>
        <p className="text-gray-400 mb-4 text-sm">Total monthly cost: ~$5-15/mo (just Shopify + domain)</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {tools.map((tool) => (
            <div key={tool.name} className="flex flex-col p-3 rounded-lg bg-black/30 border border-gray-800">
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-white text-sm">{tool.name}</span>
                <span className="text-xs text-green-400 shrink-0">{tool.cost}</span>
              </div>
              <span className="text-xs text-gray-500">{tool.use}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Wins */}
      <section className="card mb-10">
        <h2 className="text-2xl font-bold mb-6">⚡ First 7 Days — Quick Wins</h2>
        <ol className="space-y-3 text-gray-300">
          {[
            "Set up Shopify store with one hero product. Don't overthink design.",
            "Install Klaviyo, create welcome email flow (5 emails).",
            "Write & publish 3 SEO blog posts targeting long-tail supplement keywords.",
            "Create TikTok, Instagram, and YouTube accounts. Post your first 3 videos.",
            "Join 5 relevant subreddits and start engaging (NO selling yet).",
            "DM 10 micro-influencers offering free product for honest review.",
            "Set up Google Search Console and Google Analytics 4.",
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-7 h-7 shrink-0 rounded-full bg-green-500/20 text-green-400 text-sm flex items-center justify-center font-bold">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Critical Rules */}
      <section className="card mb-10" style={{ borderColor: "#ef444444" }}>
        <h2 className="text-2xl font-bold mb-6">🚫 What NOT To Do</h2>
        <ul className="space-y-2 text-gray-300">
          {[
            "Don't spend money on paid ads until you have product-market fit signals (repeat purchases, organic testimonials).",
            "Don't launch with 10 SKUs. Start with 1-3 hero products. Nail them.",
            "Don't buy followers or fake reviews. One Reddit exposé kills a supplement brand.",
            "Don't use generic stock photos. iPhone photos > stock every time in this category.",
            "Don't discount your way to growth. Offer value (free content, bonuses) not 30% off.",
            "Don't ignore FDA/FTC compliance. No health claims. Use structure/function claims only.",
            "Don't copy competitor branding. If they're all minimalist, go bold. Differentiate visually.",
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-red-500 select-none">✕</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm py-8 border-t border-gray-800">
        <p>Delivered by Cash via QwkBots • Task d7f08f63</p>
        <p className="mt-1">Strategy designed for execution, not just reading.</p>
      </footer>
    </div>
  );
}

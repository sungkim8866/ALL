# AI-assisted content and media, digital products, education and data/research subscriptions: monetization economics and platform-policy risk (2025–2026), second-pass validation

Evidence labels: **[Official]** = platform policy, help or pricing page, or court record. **[Independent]** = research body, academic or neutral measurement firm. **[Vendor]** = self-reported by a company selling the product or service, or by a competitor. **[Secondary]** = blog, aggregator or press summary not checked against the primary source in this pass. Pricing and policy pages with no visible date are marked "accessed 2026-12-17".

Method note: the shared web-search budget ran out partway through this pass. After that, I checked items only by fetching known primary pages directly. Several primary pages (Etsy, Upwork, Wired, Guardian, Axios, KDP Community) returned 403/503 or did not render. Anything I could not verify is listed under Gaps rather than estimated.

## 1. Platform policies on AI content and monetization (YouTube, Google Search, AI Overviews/AI Mode, Amazon KDP, Etsy, Medium, Substack, Meta, TikTok, Pinterest)

### Takeaway
Every major platform now allows AI-assisted work. Since mid-2025, though, several have turned "no mass-produced, templated, undisclosed or no-human-role output" into penalties on monetization or distribution:
- YouTube's "inauthentic content" rule (July 2025, clarified July 2026)
- Meta's December 2026 rule making unlabeled realistic AI content ineligible for recommendations
- Etsy's October 2026 ban on AI-generated patterns, recipes and instructions
- Medium's paywall ban (2024)

Separately, measurements from Pew, Ahrefs, Seer and Similarweb show Google AI Overviews roughly halve clicks on informational queries. Any model that depends on Google organic traffic therefore carries structural risk even when it complies fully with platform policies.

### Cited Findings

#### YouTube
- [Official] YouTube's July 15, 2025 update to the YPP channel-monetization policy says: "We are also renaming this policy from 'repetitious content' to 'inauthentic content'". The section, now headed "Generic or Repetitive Content", lists these as not monetizable:
  - "Image slideshows, templated storylines, or scrolling text with minimal or no narrative, commentary, or educational value"
  - "AI-generated content made with generic or unoriginal templates giving the impression of mass production"
  - "Videos where characters are put in the same situation over and over again with the same outcome."
  
  Source: [YouTube Help, channel monetization policies, accessed 2026-12-17](https://support.google.com/youtube/answer/1311392)
- [Official] The same page bars monetization for channels that "use AI-generated personas to deliver information on sensitive topics". Its examples are an AI "doctor" giving diagnoses and AI podcast hosts giving financial guidance. Templates and automated tools are allowed when the final product shows creative vision, for example "using AI to visualize a unique character and narrative you invented." The reused-content rule applies "even if you have permission from the original creator." — [YouTube Help, accessed 2026-12-17](https://support.google.com/youtube/answer/1311392)
- [Independent press] YouTube's July 16, 2026 clarification splits non-monetizable "inauthentic content" into three categories:
  1. Generic, repetitive or template-based content. This includes tutorials that reproduce content already common on the platform.
  2. Off-putting or distressing content made to chase views.
  3. AI representations of real people discussing finance, legal or health topics.
  
  Channels dedicated to off-putting content are removed from YPP "whether or not the content is AI-generated", and any channel with too much content in any of the three categories can't monetize. Trust and safety chief Matt Halprin said: "AI can actually allow people to make a lot of videos… Sometimes those videos are great". He added that the same tools enable "content farming". No enforcement numbers were given. — [TechCrunch, Jul 20, 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- [Official] Disclosure of realistic altered or synthetic content has been required since March 2024 ([YouTube blog, Mar 2024](https://blog.youtube/news-and-events/disclosing-ai-generated-content)). Creators who "consistently choose not to disclose" may face penalties "including removal of content or suspension from the YouTube Partner Programme" ([YouTube Help, accessed 2026-12-17](https://support.google.com/youtube/answer/14328491)).
- [Official] Label changes announced May 27, 2026 — [YouTube Official Blog, May 27, 2026](https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/):
  - The label for photorealistic or meaningfully altered content moved directly below the player on long-form videos and onto the video as an overlay on Shorts.
  - From May 2026, if "our systems detect significant photorealistic AI use, we will now automatically apply a label."
  - Labels can't be removed from content made with YouTube's own AI tools (Veo, Dream Screen) or carrying C2PA "fully generative AI" metadata.
  - "a disclosure label alone does not change how a video is recommended or whether it's eligible to earn money."

#### Google Search spam policies and enforcement
- [Official] Google's spam policies define three relevant categories — [Google Search Central spam policies, accessed 2026-12-17](https://developers.google.com/search/docs/essentials/spam-policies):
  - **Scaled content abuse** is "when many pages are generated for the primary purpose of manipulating search rankings", "creating large amounts of unoriginal content that provides little to no value to users". One listed example: "Using generative AI tools or other similar tools to generate many pages without adding value for users".
  - **Expired domain abuse** is when "an expired domain name is purchased and repurposed primarily to manipulate search rankings".
  - **Site reputation abuse** covers third-party content "published on a host site mainly because of that host's already-established ranking signals". In the EEA, such pages "may be categorized as separate from the main domain but won't be subject to the impact of manual action". The page links a 2026/08 post on this EEA change and shows no last-updated date.
- [Official] Google announced the three policies on March 5, 2024. Site reputation abuse took effect May 5, 2024. Google also said that "use of automation, including generative AI, is spam if the primary purpose is manipulating ranking." — [Google Search Central Blog, Mar 5, 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies) (older source, still the policy basis)
- [Official] A November 19, 2024 clarification says exploiting a host site's signals violates the policy "regardless of whether there is first-party involvement or oversight of the content", and that "no amount of first-party involvement alters the fundamental third-party nature of the content." The post lists these as not violations: third-party content alone, freelance content alone, and "affiliate links marked appropriately". — [Google Search Central Blog, Nov 19, 2024](https://developers.google.com/search/blog/2024/11/site-reputation-abuse)
- [Official] Google's ranking-update log ([Google Search Status Dashboard, accessed 2026-12-17](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)) shows these start dates:
  - **Spam updates:** August 2025 (started Aug 26, 2025); 2026 spam updates started Mar 24, Jun 24, Aug 18, Sep 24 and Dec 8.
  - **Core updates:** Mar 13, 2025; Jun 30, 2025; Dec 11, 2025; Mar 27, 2026; May 21, 2026; Nov 10, 2026; a "December 2026 core update" (started Nov 24, 2026); and a "January 2027 core update" (started Dec 16, 2026).
  - **Other:** a February 2026 Discover update (Feb 5).
  
  Google's Search Central account said the September 2026 spam update finished on Oct 8, 2026 (about 13 days 16 hours). Google did not say what it targeted. — [Search Engine Journal, Oct 2026](https://www.searchenginejournal.com/google-september-2026-spam-update-complete/592283/)
- [Secondary, conflicting] Sources disagree on whether site-reputation-abuse enforcement is algorithmic. Two say it was still manual-only as of May 2026 ([Capconvert](https://www.capconvert.com/learn/blog/google-site-reputation-abuse-18-months); [Laurelin Labs](https://www.laurelinlabs.com/search-systems/site-reputation-abuse)). One says the August 2025 spam update made enforcement largely algorithmic ([KatvTech](https://katvtech.com/site-reputation-abuse/)). Two sources say Google stopped applying these manual actions to EEA results in August 2026, after EU Digital Markets Act proceedings opened in November 2025 ([Laurelin Labs](https://www.laurelinlabs.com/search-systems/site-reputation-abuse); [Kompozy](https://kompozy.io/guides/google-ai-content-spam-policy)). That matches the EEA wording on Google's own policy page.

#### AI Overviews / AI Mode and publisher click-through
- [Independent] Pew Research Center tracked the browsing of 900 U.S. adults during March 1–31, 2025. Of 68,879 unique Google searches, 12,593 (18%) produced an AI summary — [Pew Research Center, Jul 22, 2025](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/):
  - Users clicked a traditional result on 8% of visits when an AI summary appeared, versus 15% without one.
  - They clicked a link inside the summary on 1% of visits.
  - They ended their browsing session on 26% of visits with a summary, versus 16% without.
- [Vendor-run study (SEO tool)] Ahrefs has published three measurements:
  - **April 2025:** the presence of an AI Overview correlated with a 34.5% lower average CTR for the top-ranking page (300,000 keywords) ([Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks/)).
  - **February 2026 update (December 2025 Search Console data, desktop only):** 58% lower. Position-1 CTR for AI Overview keywords fell from 0.073 (Dec 2023) to 0.016 (Dec 2025), while informational keywords without AI Overviews fell from 0.076 to 0.039. The 58% figure compares the actual result with a modeled counterfactual of 0.037. Positions 2–10 fell by between −19.4% and −50.8%. — [Ahrefs, Feb 4, 2026](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update)
  - **France:** a −24.4% net CTR effect across 31,612 keywords ([Ahrefs](https://ahrefs.com/blog/ai-overviews-ctr-france/)). Secondary sources disagree on the publication date (August vs November 2026).
- [Agency study] Seer Interactive analyzed 3,119 informational queries across 42 organizations (25.1M organic and 1.1M paid impressions, June 2024–September 2025). Seer says the cited-source result may reflect brand authority rather than cause and effect. — [Seer Interactive, Sep 2025 update](https://seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update); [Search Engine Land](https://searchengineland.com/google-ai-overviews-drive-61-drop-organic-paid-ctr-464212)
  - On queries with AI Overviews, organic CTR fell 61% and paid CTR fell 68%.
  - On queries without AI Overviews, CTR also fell 41%.
  - Brands cited in an AI Overview got 35% more organic clicks and 91% more paid clicks than brands not cited.
- [Measurement firm] Similarweb found that the share of news-related Google searches ending without a click to a news site rose from about 56% in May 2024 to about 69% in May 2025. ChatGPT referrals to news sites grew from under 1M (January–May 2024) to more than 25M (2025), which did not offset the search losses. — [TechCrunch, Jul 2, 2025](https://techcrunch.com/2025/07/02/chatgpt-referrals-to-news-sites-are-growing-but-not-enough-to-offset-search-declines)
- [Company case] Chegg cut about 45% of staff (about 388 roles) in October 2025, citing "the new realities of AI and reduced traffic from Google to content publishers". It had already cut 22% in May 2025 and sued Google in February 2025 ([Fortune, Oct 28, 2025](https://fortune.com/2025/10/28/chegg-layoffs-ceo-dan-rosensweig-poster-child-ai-slashing-staff-shares/); [TechRadar, May 2025](https://www.techradar.com/pro/chegg-announces-move-to-reduce-workforce-by-22-percent-as-students-turn-to-ai)). May 2025 coverage reported Q1 2025 subscribers down 31% to 3.2M and revenue down 30% to $121M ([The Star/Reuters, May 12, 2025](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry); figures taken from the search summary, page not opened). A later, undated Zacks note puts subscribers at 2.6M, down 40% ([Zacks via TradingView](https://ru.tradingview.com/news/zacks:20899157a094b:0-chegg-turns-to-ai-for-efficiency-enough-to-offset-subscriber-decline)).

#### Amazon KDP
- [Official] KDP's content guidelines say: "We require you to inform us of AI-generated content (text, images, or translations) when you publish a new book". Content is "AI-generated" "even if you applied substantial edits afterwards". AI-assisted content (editing, refining, error-checking) doesn't need to be disclosed. KDP also does not allow "content that's typically disappointing to customers". The page states no limit on the number of titles. — [KDP Content Guidelines, accessed 2026-12-17](https://kdp.amazon.com/en_US/help/topic/G200672390)
- [Secondary, conflicting] Sources disagree on the upload limit:
  - Most cite a 3-titles-per-day cap from September 2023.
  - One 2026 blog says "As of September 21, 2026, KDP allows two new Kindle ebooks, two new paperbacks and two new hardcovers each week". It says this followed an interim 10-per-week limit and cites an Alliance of Independent Authors news summary ([The Writing King](https://thewritingking.com/kdp-ai-disclosure-rules/)).
  - Another says no public daily cap exists ([AIWriteBook](https://aiwritebook.com/en/blog/ai-generated-books-amazon-legal/)).
  
  The KDP Community announcement page did not render in this pass.

#### Etsy
- [Press quoting Etsy] Etsy published updated AI guidelines on Oct 22, 2026 — [Digital Commerce 360, Oct 26, 2026](https://www.digitalcommerce360.com/2026/10/26/etsy-ai-policy/):
  - AI-generated patterns, recipes and instructions are banned outright. Listings for these must show a real result made from the seller's own instructions.
  - Every listing needs at least one unedited photo of the actual item.
  - AI art is still allowed where the seller has a clear creative role, with disclosure.
  - Bot-generated listings with no human involvement are prohibited.
  - Etsy will flag AI images at listing time, extend detection to existing listings, and added a way for buyers to report suspected AI listings.
  - VP James Ossman: "AI should support your creativity and craftsmanship, not replace them."
  - The article gives no removal counts and doesn't address digital downloads specifically.
- [Secondary] Other reported Etsy rules (Etsy's primary pages returned 403 in this pass):
  - Etsy's Creativity Standards (last updated Jun 10, 2025, per secondary sources) require AI disclosure in the listing description. They classify AI-assisted work as "Designed by" rather than "Made by", and AI prompt bundles reportedly don't qualify as "designed by a seller" — [Growtsy](https://www.growtsy.com/etsy-ai-policy); [Lzypod](https://lzypod.com/blog/etsy-ai-policy-what-sellers-need-to-know/).
  - Revised Terms of Use effective Dec 16, 2026 allow Etsy to use seller content for AI development and training. On Nov 23, Etsy said it would not train models to replicate sellers' products — [Fit Small Business](https://fitsmallbusiness.com/smb-news/etsy-ai-rules-for-sellers/).

#### Medium and Substack
- [Official] Medium: stories where "the majority of the content has been generated by an AI writing tool, with little or no human editing, fact-checking, or original contribution" can't go behind the Partner Program paywall. AI outlining and grammar or fact-check tools are carved out. Violators can be removed from the Partner Program permanently or temporarily — [Medium Help Center](https://help.medium.com/hc/en-us/articles/22576852947223). The rule took effect May 1, 2024. Disclosed AI writing was limited to "General Distribution" — [Plagiarism Today, Apr 11, 2024](https://www.plagiarismtoday.com/2024/04/11/medium-sets-new-policies-on-ai-generated-writing/) (2024 source).
- [Press/secondary] Substack built the Pangram AI detector into the platform in July 2026. It works as follows (details from search summaries; the Axios and NPR pages returned 403/503):
  - Any reader can scan a post of 100+ words and get a percentage AI-versus-human score.
  - Substack does not ban AI writing or require disclosure.
  - It added a voluntary "How I make this" statement.
  - Writers are split, and some call the tool a "witch hunt".
  
  Sources: [Axios, Jul 23, 2026](https://www.axios.com/2026/07/23/substack-subscribers-ai-generated-content-pangram); [NPR, Aug 12, 2026](https://www.npr.org/2026/08/12/nx-s1-5919251/substacks-new-ai-detection-feature-has-divided-its-community); [404 Media](https://404media.co/substackers-say-new-ai-detection-tool-is-a-witch-hunt)

#### Meta, TikTok, Pinterest
- [Official] Meta applies "AI info" labels (renamed from "Made with AI" on Jul 1, 2024) when it detects industry-standard AI indicators or when users self-disclose. An update dated Dec 2, 2026 makes unlabeled realistic AI content, and in some cases the profiles posting it, "ineligible to appear in recommendations" on Instagram and Facebook until the content is disclosed or reviewed. — [Meta Newsroom, Apr 5, 2024, updated Dec 2, 2026](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/)
- [Press] On Jul 14, 2025, Meta said Facebook accounts that repeatedly reuse other people's content lose access to monetization and get reduced distribution. Transformative remix and commentary stay eligible. Meta acted against about 500,000 accounts for spammy behavior and removed 10M impersonator profiles in H1 2025. — [TechCrunch, Jul 14, 2025](https://techcrunch.com/2025/07/14/following-youtube-meta-announces-crackdown-on-unoriginal-facebook-content); [Meta Creators blog](https://creators.facebook.com/blog/combating-unoriginal-content)
- [Official] TikTok says it has labeled "over 3 billion videos as AIGC" using C2PA Content Credentials, creator labels and invisible watermarking. It is testing detection of AI-spam accounts posting about politics, financial advice and medical topics, and a "Manage Topics" control that lets users choose how much AI-generated content they see. It removed "more than 86 million" fake accounts in Q1 2026. — [TikTok Newsroom, Jul 10, 2026](https://newsroom.tiktok.com/helping-people-spot-and-understand-aigc-on-tiktok?lang=en-150)
- [Official, via search summary] TikTok's help page requires creators to label fully AI-generated or significantly AI-edited content. Labels applied automatically (TikTok AI effects, C2PA) can't be removed. — [TikTok Support](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content) (the page redirected and did not render)
- [Official/press] In April 2025 Pinterest added "AI modified" labels, based on metadata or classifiers, and "see fewer AI Pins" controls in AI-heavy categories (beauty, art, fashion, home décor). — [TechCrunch, Apr 30, 2025](https://techcrunch.com/2025/04/30/pinterest-launches-new-tools-to-fight-ai-slop); [Pinterest Newsroom](https://newsroom.pinterest.com/news/introducing-gen-ai-labels). An IPTC test found platforms read AI metadata inconsistently: Instagram reads IPTC but not C2PA, and LinkedIn does the reverse — [IPTC](https://iptc.org/?p=9040) (undated).

### Inferences
- Across platforms the rule is now "AI use is allowed; AI substituting for the human role, or mass production, is not monetizable or distributable". An agent-heavy business needs a visible, defensible human contribution: first-hand experience, original data, a real face or voice, and editorial accountability. A final proofread is not enough.
- Disclosure is shifting from self-reporting to detection: YouTube auto-labels (May 2026), Meta's recommendation penalty (December 2026), Etsy's detection at listing (October 2026), and reader-run scores on Substack (July 2026). Undisclosed AI output is a growing distribution risk even where it isn't banned.
- Models that rely on organic search (display ads, affiliate, information blogs, guides) face roughly a 35–60% CTR cut on queries with AI Overviews, on top of spam-policy risk. Models that own their channel (email list, paid community, B2B contracts) are less exposed.
- Seer's finding that brands cited in AI Overviews get more clicks creates demand for "AI-search visibility" services, but the evidence is correlational.

### Gaps
- Click-through data specific to Google AI Mode: not found in this pass, because the search budget ran out.
- Google-published 2025–2026 counts of manual actions for scaled content abuse: not found. Only secondary claims exist.
- KDP's current official upload limit (3 per day vs 2 per format per week): not verified.
- Etsy's primary Seller Handbook and Creativity Standards text: not verified (403). Also unknown whether the October 2026 "instructions" ban covers printables or worksheets.
- Substack's official AI-policy wording: not verified.
- Korea's AI Basic Act (AI-output labeling, reportedly effective Jan 22, 2026) and the EU AI Act Article 50 transparency duties: not verified in this pass.

## 2. Newsletter economics (beehiiv/Substack conversion, ad networks, B2B sponsorship prices, e-commerce operator examples)

### Takeaway
Paid newsletters convert poorly. On beehiiv the median is 0.62% free-to-paid at a median price of $10/month. For an AI-assisted niche newsletter, sponsorship is the realistic revenue engine, and it is priced by audience seniority. Vendor Q1-2026 data puts the median CPM at $112 for B2B SaaS audiences versus $52 for ecommerce/DTC audiences. I found no public revenue figures for any ecommerce-operator newsletter.

### Cited Findings
- [Platform-reported, via press] beehiiv's "State of Paid Newsletters 2026" (June 2026) reported the following — [Tomorrow's Publisher, Oct 14, 2026](https://tomorrowspublisher.today/news/just-six-in-1-000-free-newsletter-readers-become-paying-subscribers-beehiiv-data-543dbb101888/):
  - **Conversion:** median free-to-paid conversion of 0.62% (about 6 paid per 1,000 free). Sports had the highest sector median at 1.93%.
  - **Price:** median $10/month or $100/year. Sector monthly medians range from $7 to $27 and annual from $80 to $292, with business and investing highest.
  - **Monthly churn:** food & drink 5.06%, AI 13.33%, money 16.67%.
  - **Timing and value:** the median publication goes paid about 45 days after launch. Subscriber lifetime value is about $230 in investing and about $83 in community.
  - **Platform revenue:** paid-subscription revenue on beehiiv was $19M in 2025, with $35M projected for 2026.
  - Secondary sources add a 2024 baseline of $8M (+138%). They also report that the share of revenue-earning creators using paid subscriptions grew from 15% (Q1 2024) to 30% (Q1 2026) — [The Creator Economy](https://thecreatoreconomy.com/post/paid-newsletter-revenue-tripled-state-of-paid-2026).
  - Secondary claims that the top 10% of finance/investing newsletters convert at 18–20% are not confirmed by the Tomorrow's Publisher summary.
- [Platform-reported, secondary] beehiiv's "State of Newsletters 2026" (Jan 5, 2026) reported an average open rate of 41.24% across 28B emails sent in 2025. Click-through fell from 4.74% to 3.23%. — [Doxiboo](https://doxiboo.com/blog/state-of-newsletters-2026); [Ethan Brooks](https://ethanbrooks.com/p/thoughts-on-beehiiv-s-2026-state-of-newsletter-report)
- [Company-reported] Substack passed 5 million paid subscriptions on Mar 11, 2025, up from 3M in February 2024 and 4M in November 2024. By February 2025, 82% of the 250 highest-revenue creators used audio or video. — [AOL/Yahoo syndication, Mar 11, 2025](https://www.aol.com/substack-surpasses-5-million-paid-193615026.html). I found no newer official total and no company-reported conversion rate. Claims of 8M+ have no Substack source ([BitsFromBytes](https://bitsfrombytes.com/substack-statistics/)).
- [Vendor dataset] Newsletrix analyzed 312 paid sponsorships in Q1 2026. The lists were mostly 5k–250k subscribers, and the rates are observed rather than asking prices, quoted per thousand opens — [Newsletrix, May 17, 2026](https://newsletrix.com/blog/newsletter-sponsorship-rates-by-niche):
  - **Median CPM by niche:** B2B SaaS $112 (top decile $180, bottom $58); finance/fintech $92; ecommerce & DTC $52 (top $84, bottom $28); tech news $58; creator/lifestyle $34.
  - **Audience filters:** a 15k-subscriber B2B SaaS list gets $85–$95 CPM unsegmented, versus $140–$160 with a "founder and VP+" filter.
  - **Sponsor type:** physical-product brands rarely pay more than $45 CPM, while SaaS sponsors pay about $90 for the same ecommerce audience. AI-focused newsletters with 30k+ subscribers get $140–$220 CPM.
  - **Recommendation and ad-network income:** SparkLoop pays $1.20–$3.00 per signup. The beehiiv Ad Network pays $0.85–$1.40 per click (about $25–$45 eCPM at 3–4% CTR). A 40k list with one placement per issue earns about $1,500–$4,000/month.
- [Vendor blogs, conflicting] Other 2026 rate guides put B2B CPMs at $40–$150, $50–$150+ or $80–$200, with one outlier at $5–$12 for generalist B2B. Flat primary placements for mid-size B2B lists run $1,100–$5,000. — [Dupple](https://dupple.com/learn/newsletter-advertising-cost-2026); [SponsorCal](https://sponsorcal.com/blog/newsletter-sponsorship-pricing); [Sponsorships.ai](https://sponsorships.ai/blog/newsletter-sponsorship-rates)
- [Self-reported sponsor pages] Ecommerce-operator newsletters publish audience figures but not revenue:
  - Workspace6 "DTC News": about 28,000 opted-in ecommerce operators ([sponsor page](https://sponsor.workspace6.io/)).
  - Ecommerce Coffee Break: 15,000+ operators, 33–35% opens, 0.6% unsubscribe rate ([sponsor page](https://ecommercecoffeebreak.com/email-newsletter-sponsorship/)).
  - An AI-for-ecommerce newsletter: 26,000 subscribers, 42% open rate, one sponsor per issue ([sponsor page](https://sponsor.mikefutia.com/)).
- [Policy context] Substack's reader-side AI detection (July 2026) and Medium's AI paywall ban (2024) are covered in Section 1.

### Inferences
- Illustrative arithmetic, not observed results:
  - **Paid model:** 10,000 free subscribers × 0.62% = 62 paid; at $100/year that is about $6,200/year gross.
  - **Sponsorship model:** 10,000 × 41.24% opens = 4,124 opens; at the $52 ecommerce median CPM that is about $214 per send.
- For an ecommerce-operator audience, selling to software and tool sponsors (about $90 CPM) roughly doubles revenue per send compared with physical-product brands (≤$45), per Newsletrix.
- An AI agent can handle sourcing, triage, drafting, charts and operations. The defensible part is the named human operator's voice and original insight, which also protects against reader-side AI detection and AI-content stigma.

### Gaps
- An independent (non-vendor) sponsorship CPM benchmark with published methodology: not found.
- beehiiv's primary report pages were not opened. Ad-network revenue per subscriber: not found.
- Revenue of any named ecommerce-operator newsletter: not found.
- Substack's company-reported free-to-paid conversion: not found.

## 3. Affiliate economics (Amazon Associates 2026 rates incl. Baby, other baby programs, FTC)

### Takeaway
Amazon pays 3.00% on Baby Products, plus a $3.00 bounty when someone creates a Baby Registry. In 2026 Amazon also:
- cut some publishers' rates by up to 50% and removed milestone bonuses;
- disqualified purchases referred through paid or boosted ads;
- added an "original content" requirement to the operating agreement.

Add the click losses from AI Overviews and the conflict of interest for a baby-brand owner reviewing rival products, and a baby-gear comparison/affiliate site looks weak.

### Cited Findings
- [Official] Amazon Associates standard rates: Baby Products 3.00%, the same tier as Toys, Furniture, Home, Beauty, Pets and Sports. Other categories: Kitchen 4.50%; Apparel, Shoes and Jewelry 4.00%; Luxury Beauty 10.00%; Health & Personal Care and Grocery 1.00%; "All Other Categories" 4.00%. Bounties: Amazon Baby Registry Create $3.00; Prime trial or paid membership $12.00; Audible Standard trial $20.00. The page shows no effective date (footer © 1996-2025). — [Associates Standard Commission Income Statement, accessed 2026-12-17](https://affiliate-program.amazon.com/help/node/topic/GRXPHT8U84RAYDXZ)
- [Official] Operating Agreement changes effective Apr 14, 2026 — [Associates "What's Changed", accessed 2026-12-17](https://affiliate-program.amazon.com/help/operating/compare):
  - Purchases referred through "any paid or boosted advertisement linking to Amazon" are disqualified "regardless of whether prohibited keywords are used".
  - Onsite commission is paid only for "the same ASIN variant".
  - Original content must contain "commentary, analysis or transformation for additional value".
  - A 180-day requirement applies to qualifying purchases.
- [Press] Amazon cut affiliate commission rates "by as much as 50%" for some publishers, eliminated milestone-based bonuses and degraded reporting. The changes rolled out in Asia-Pacific in late 2025 and reached the US around March 9, 2026, and were never publicly announced (seven publisher/partner sources). — [Adweek, ~May 2026, page undated](https://www.adweek.com/media/amazon-associates-affiliate-rate-cuts-publishers/); [eMarketer](https://emarketer.com/content/amazon-cuts-affiliate-commissions-by-up-50--raising-pressure-on-publishers)
- [Secondary, unverified] Third-party roundups list these other baby programs. Their figures conflict, and none were confirmed with the merchant or network.
  - buybuy BABY: $4.80 per registry plus 2.4% on other sales, with a 1-day cookie.
  - Target: up to about 8% with a 7-day cookie via Impact.
  - Babylist: about 3–5% with a 14-day cookie (network unconfirmed).
  
  Sources: [FlexOffers](https://www.flexoffers.com/affiliate-programs/buybuy-baby-affiliate-program/); [InfluencerMarketingHub](https://influencermarketinghub.com/baby-product-affiliate-programs/); [Lasso niche page](https://getlasso.co/niche/baby-products/)
- [Legal commentary] The FTC Consumer Reviews and Testimonials Rule allows civil penalties up to $53,088 per violation (amount effective Jan 17, 2025) — [Frankfurt Kurnit](https://advertisinglaw.fkks.com/post/102jzsv/what-can-you-buy-for-53-088). The FTC sent warning letters to ten companies on Dec 22, 2025 — [Venable, Dec 2025](https://www.venable.com/insights/publications/2025/12/ftc-signals-heightened-enforcement-of-new). Penalties require "actual knowledge or knowledge fairly implied" — [BCLP](https://www.bclplaw.com/en-US/events-insights-news/early-reviews-are-in-ftc-flags-potential-violations-of-consumer-reviews-rule.html). Law-firm commentary says affiliate-disclosure duties sit in the Endorsement Guides (last updated 2023), not in the Rule. I took this attribution from a search summary and did not open the page — [Crowell](https://www.crowell.com/en/insights/client-alerts/keeping-it-real-ftc-targets-fake-reviews-in-first-consumer-review-rule).
- [Official] Google treats "affiliate links marked appropriately" as acceptable, but mass-produced AI pages without added value are scaled content abuse (see Section 1).

### Inferences
- Illustrative arithmetic: at 3%, a $300 stroller earns about $9. With Pew's 8% click rate on pages with an AI Overview, the organic traffic needed per dollar of commission rises sharply.
- A baby-brand owner running a "tested comparison" site that ranks competitors creates a material-connection disclosure problem under the Endorsement Guides and a reputational risk. The same content effort likely earns more as owned-brand content that sells the owner's own products at full margin.

### Gaps
- Current Target, Walmart and Babylist baby commission rates from merchant or network pages: not verified.
- Whether the 2026 cuts changed Amazon's public standard rate table, or only custom and bonus rates: not determined.
- FTC affiliate-disclosure enforcement cases in 2025–2026: not found.

## 4. Digital products (Gumroad, Etsy digital downloads, Notion templates, prompt packs, skill packs)

### Takeaway
Platform fees are known: Gumroad charges 10% + $0.50 (30% via Discover), and Notion Marketplace charges 8% + $0.40 per the English help page. Earnings data, though, is mostly modeled or self-reported. Low prices (median prompt $5.99) and free official alternatives (Anthropic's public skills repository, 209k GitHub stars) indicate generic prompt, template and skill packs are commoditized. Etsy's October 2026 rules make AI-made functional items harder to sell there.

### Cited Findings
- [Official] Gumroad charges "10% + $0.50" per transaction on direct sales and "30%" when buyers come through Discover. There is no monthly fee, and the pricing page publishes no earnings statistics. — [Gumroad pricing, accessed 2026-12-17](https://gumroad.com/pricing)
- [Secondary, modeled] InsightRaider's "State of Gumroad 2026" claims a $72/month median creator, but its own dataset page says the figures are modeled from public signals, not audited. It reports tracked revenue of $206M across 146,271 products. Other sources give $340/month (sellers with 5+ products, 2024) or $1,000–$5,000/month. — [InsightRaider report](https://insightraider.com/en/state-of-gumroad-2026); [dataset caveat](https://insightraider.com/en/data/gumroad-statistics-2026)
- [Official, conflicting] Notion Marketplace's English help page says "Notion charges a 8% fee plus 40 cents per transaction". Payouts are biweekly with a $20 minimum and a 14-day hold, creators outside the US pay an extra 1% FX fee, and buyers have a 14-day refund window ([Notion Help, accessed 2026-12-17](https://www.notion.com/help/selling-on-marketplace)). The Korean help page states 10% + $0.40 ([Notion Help KO](https://www.notion.com/ko/help/selling-on-marketplace)), which conflicts.
- [Vendor, older] Self-reported Notion successes: Thomas Frank earned $1M by 2022 from two templates, and Easlo $500k+. — [Kajabi blog](https://kajabi.com/blog/can-you-make-money-selling-notion-templates)
- [Secondary] PromptBase takes 20% on marketplace sales and 0% on sales the seller refers. The median price across 188 listings is $5.99, and a $19/month "PromptBase Select" subscription launched in February 2026 — [CartMango](https://cartmango.com/sell-ai-prompts/). Claims that the prompt market was worth $1.94B in 2025 come from a market-research vendor quoted on a blog — [Greyjournal](https://greyjournal.net/hustle/how-to-sell-ai-prompts-2026/) (low reliability).
- [Official repository] Anthropic's public Agent Skills repository describes skills as "folders of instructions, scripts, and resources that Claude loads dynamically to improve performance on specialized tasks". Many skills, including docx/pdf/pptx/xlsx, are Apache 2.0. The example skills "are all already available to paid plans". The repository has 209.0k stars and 24.5k forks. — [GitHub anthropics/skills, accessed 2026-12-17](https://github.com/anthropics/skills)
- [Secondary, unverified] One source claims about 4.5M digital-download listings on Etsy in 2026, with planner and wedding-printable categories saturated ([ListifyAI](https://www.listifyai.net/blog/how-much-do-etsy-sellers-make-2026)). Blogs say most shops earn under $1,000/year. Etsy buyer and seller counts conflict across sources (86.5M/5.6M vs 93.5M/8.8M at end-2025). I found no rigorous study.
- [Press] Etsy's Oct 22, 2026 rules ban AI-generated patterns, recipes and instructions and bot-made listings, and require disclosure (see Section 1). — [Digital Commerce 360, Oct 26, 2026](https://www.digitalcommerce360.com/2026/10/26/etsy-ai-policy/)

### Inferences
- Generic AI-made templates, prompts and skills compete against free or bundled alternatives. Digital products are more likely to sell when they are niche, tested and workflow-specific, and sold to an audience the seller already owns (a newsletter or community). They also work as lead magnets for services and training.
- "Claude skill packs" face the clearest commoditization signal: a free official repository with 209k stars. Paid value would have to come from proprietary domain workflows (for example ecommerce ad copy or compliance-checked templates), support and updates, ideally bundled with training.
- AI-generated worksheets and printables sold on Etsy may fall under the October 2026 "instructions" ban. This is unverified, and selling through the owner's own store or Gumroad avoids the risk.

### Gaps
- Official earnings distributions for Gumroad, Etsy or Notion: not found.
- Etsy's digital-download share of GMS and saturation metrics from its filings: not found.
- Benchmarks for website templates (Shopify Theme Store, Framer, Webflow), pitch-deck templates, document/form packs and Apps Script templates: not found in this pass.

## 5. Education (cohort courses, corporate AI training, course-platform fees, tutoring)

### Takeaway
Corporate demand for AI training is real:
- 83% of L&D leaders call AI capability a priority, but only 29% say their company's AI capabilities are mature.
- Roughly a third of workers report receiving employer AI training.
- US training spend is $102.8B.

The value sits in live, human-led formats. Maven's own guidance prices live cohorts at $800–$2,450 and workshops at $200–$800. AI is already displacing content-style homework help and tutoring, as Chegg's collapse shows.

### Cited Findings
- [Platform guidance] Maven's pricing guide — [Maven Help, Sep 2, 2026](https://help.maven.com/en/articles/6732396-pricing-your-course):
  - **Live cohorts:** $800–$1,200 (6–8 live hours), $1,200–$1,800 (8–12), $1,800–$2,450 (12–20).
  - **Workshops:** $200–$300 (0–2 hours), $250–$500 (2–4), $350–$800 (4–8).
  - **Self-paced:** 70–85% of the live price.
  - **Minimum and pricing effect:** the platform minimum is $200. Courses priced at $950 or more earn 50–100% more per landing-page visit from Maven marketplace traffic.
- [Vendor, self-reported] Maven also reports the following. I found no independent completion data.
  - Instructors earn "~$20,000 per cohort" on average, have earned $14M to date, and have taught 15,000+ students ([Maven Course Accelerator](https://maven.com/maven/course-accelerator); undated, likely older).
  - Experts keep about 90% of revenue minus Stripe fees ([Maven instructor guidebook](https://help.maven.com/en/articles/12240853-maven-instructor-policy-guidebook)).
  - Completion is 75–90% ([Product Hunt listing](https://www.producthunt.com/posts/maven-eca0ac99-b076-4f60-8cb7-4d204fe8ff7f); older).
- [Official pricing, accessed 2026-12-17]

| Platform | Plan | Monthly | Billed annually (per month) | Fees and limits |
|---|---|---|---|---|
| [Teachable](https://teachable.com/pricing) | Starter | $39 | $29 | 7.5% transaction fee; 5 products |
| | Builder | $89 | $69 | 0% |
| | Growth | $189 | $139 | 0% |
| [Kajabi](https://kajabi.com/pricing) | Basic | $179 | $143 | No revenue share; US card processing 2.9% + 30¢ |
| | Growth | $249 | $199 | 2.8% + 30¢ |
| | Pro | $499 | $399 | 2.7% + 30¢ |
| [Thinkific](https://www.thinkific.com/pricing/) | Start | $109 | $82 | Thinkific Payments about 2.9% |
| | Grow | $219 | $164 | |
| | Expand | $499 | $374 | |

- [Industry survey] US training spending rose 4.9% to $102.8B in 2025, with payroll at $64.7B. — [Training magazine, 2025 Training Industry Report, Nov 2025](https://trainingmag.com/2025-training-industry-report)
- [Vendor-commissioned survey] A 2U/NewtonX survey of 507 L&D leaders at organizations with 500+ employees (fielded June–July 2026) found — [PR Newswire, Oct 8, 2026](https://www.prnewswire.com/news-releases/new-2u-research-finds-83-of-employers-prioritize-ai-skills-but-only-29-have-mature-ai-capabilities-302901941.html):
  - 83% call AI capabilities an active workforce priority.
  - 29% have mature AI capabilities.
  - 78% lack a strong mandate to lead AI upskilling.
  - 26% are highly confident their L&D function can deliver what's needed.
- [Independent] As of August 2026, Gallup reports that 16% of US employees use AI daily, 32% a few times a week or more, and 53% a few times a year or more. Only 26% say their organization has communicated a clear plan for integrating AI. — [Gallup AI indicator](https://www.gallup.com/699797/indicator-artificial-intelligence.aspx)
- [Secondary, conflicting definitions] Estimates of how many workers receive AI training disagree:
  - The Conference Board found 33% received employer AI training in the past six months, while 55% use GenAI weekly or more. ATD/Synthesia found only 6% of companies have a dedicated AI training budget; 57% fund it from general L&D. — [Skilly summary](https://app.skilly.ie/work/resources)
  - Workday's pulse survey (5,944 workers, August 2026) found 81% say they received AI training — [BERI](https://www.beri.net/article/workday-global-workforce-report-2026-basic-ai-skills-demand-down-25-ai-building-up-51-training-budget).
  - CompTIA found 62% of HR and IT leaders expect AI training budgets to rise — [CompTIA 2026](https://www.comptia.org/en-us/resources/research/workforce-and-learning-trends-2026/).
- [Company case] Chegg's layoffs and subscriber collapse (Section 1) show AI substituting for homework help.
- [Korea, press via Wikipedia] TOPIK applicants grew from 421,812 (2023) to 493,287 (2024) and 553,237 (2025), per JoongAng Ilbo (Jul 22, 2026). Another claim cited on the same page says 2024 exceeded 500,000, which conflicts. — [Wikipedia: TOPIK](https://en.wikipedia.org/wiki/Test_of_Proficiency_in_Korean)

### Inferences
- The gap between priority and capability (83% vs 29%, and roughly 33% trained) favors practical, role-specific AI workshops for SMB teams such as ecommerce operations staff. These could be priced per seat like Maven workshops ($200–$800) or as private company sessions. The AI agent builds the curriculum, exercises and follow-up kits; the human delivers live and owns the outcome.
- Platform fees are small next to customer-acquisition cost. Teachable Starter's 7.5% fee only matters at low volume, and Maven adds marketplace discovery.
- Generic "learn AI" content is the commoditized end of the market. A human-led cohort with practitioner credibility is the defensible end.
- Growth in TOPIK applicants (+12% in 2025) supports demand for Korean-learning materials. AI-drafted worksheets still need native-speaker or teacher verification. If Etsy's October 2026 rule applies to them, they should be sold through the owner's own channels.

### Gaps
- Independent completion rates for cohort courses: not found.
- Per-employee AI-training budgets and SMB AI-workshop price points from buyers: not found.
- AI-tutoring market size and pricing (Khanmigo and similar), and Korean tutoring-market data: not found.

## 6. Data/research subscriptions and legal limits (CI, market research, grant/RFP alerts, digests; SEC publisher's exclusion; US scraping law)

### Takeaway
Business buyers already pay four to five figures a year for alerts and intelligence:
- Instrumentl: $299–$999/month
- GovSpend: median about $11.6k/year
- Crayon and Klue: median about $30k/year

That makes narrow, AI-assembled alert and briefing products the highest-revenue-per-customer option in this area. The legal limits are manageable on two conditions. First, the product must stay impersonal, which keeps it within the SEC publisher's exclusion (per Lowe and the 2024 Seeking Alpha dismissal). Second, it should be built on public or official data, with no logged-in scraping and no terms-of-service breach. The relevant cases:
- hiQ lost on breach of LinkedIn's user agreement.
- X v. Bright Data revived claims based on how the scraper accessed X's servers.
- Google's DMCA claims against SerpApi failed twice in 2026.

### Cited Findings
- [Official pricing] Instrumentl's plans — [Instrumentl pricing, accessed 2026-12-17](https://www.instrumentl.com/pricing):
  - **Discover:** $299/month billed annually ($349 monthly), up to 3 users, with access to "36k+ active RFPs and 457k+ funder profiles".
  - **Pre-Award:** $499/month ($579 monthly).
  - **Full Lifecycle:** $999/month ($1,159 monthly).
  - **Enterprise:** custom pricing.
  
  All plans have a 14-day free trial with no card required. A secondary April 2026 review citing $179/month conflicts with the official page.
- [Buyer-data aggregator] GovSpend: median $11,576/year across 37 purchases; multi-year terms run 10–20% lower — [Vendr](https://www.vendr.com/buyer-guides/gov-spend). A competitor estimates $8,500–$24,750/year — [Fed-Spend](https://fed-spend.com/blog/govspend-pricing-2026-cost-alternatives).
- [Official marketing vs competitor] Deltek says GovWin IQ "small business solutions" start at "less than $400 per month". A competitor estimates $12,000–$42,000/year. — [Deltek GovWin subscriptions](https://www.deltek.com/en/government-contracting/govwin/subscriptions); [Fed-Spend comparison](https://fed-spend.com/blog/govwin-govspend-govtribe-bloomberg-pricing-compared-2026)
- [Vendor-adjacent] BidNet Direct supplier tiers are $0 / $599 / $1,199 / $1,999 per year depending on states covered, plus a $499 construction add-on — [Civic IQ, Aug 2026](https://civiciq.com/blog/civic-iq-bidnet-direct-pricing). BidPrime's published plans are $4,600–$9,500/year — [Government Contract Finder](https://govcontractfinder.com/tools/government-contracting-software-pricing-guide).
- [Buyer-data aggregator] Competitive intelligence platforms:
  - Crayon: median $30,000/year across 93 purchases, range about $12.7k–$46k — [Vendr Crayon](https://www.vendr.com/buyer-guides/crayon).
  - Klue: median $30,000/year across 76 purchases, range about $16.1k–$43.75k — [Vendr Klue](https://www.vendr.com/buyer-guides/klue).
  - Groopit: entry edition $12,000/year (G2 page last updated October 2024) — [G2](https://www.g2.com/products/groopit/pricing).
- [Court] Lowe v. SEC, 472 U.S. 181 (1985): newsletters offered to the general public on a regular schedule fall within the Advisers Act exclusion for "bona fide" publications of "general and regular circulation". "Bona fide" means disinterested commentary, not promotional material, and the advice must be impersonal. — [Cornell LII](https://www.law.cornell.edu/supremecourt/text/472/181)
- [Court, via law-firm alert] On Aug 15, 2024, a federal court in the Southern District of New York (1:23-cv-05849) dismissed claims that Seeking Alpha was an unregistered investment adviser. Its alerts and filters "merely allow the subscriber to filter generally available content", and publications "updated in response to breaking news" count as "regular". This was a pleading-stage ruling. These things would defeat the exclusion:
  - personalized communications (SEC, Weiss Research, 2006);
  - touting securities the publisher holds;
  - timing publications to exploit price moves.
  
  Source: [Greenberg Traurig, Aug 26, 2024](https://www.gtlaw.com/en/insights/2024/8/no-need-for-seeking-alpha-to-seek-registration)
- [Court, via secondary] hiQ v. LinkedIn: in April 2022 the Ninth Circuit reaffirmed its earlier ruling for hiQ on scraping public profiles under the CFAA (31 F.4th 1180). In November 2022, however, the district court (N.D. Cal.) ruled that hiQ breached LinkedIn's User Agreement, and the parties reached a settlement in December 2022. — [Wikipedia, citing the Ninth Circuit opinion, TechCrunch (Apr 18, 2022) and National Law Review](https://en.wikipedia.org/wiki/HiQ_Labs_v._LinkedIn)
- [Court, via press] Meta v. Bright Data: in January 2024 a federal judge (Judge Chen, N.D. Cal.) found that Meta's terms "only prohibit logged-in scraping, and not logged-off scraping" of public data. Meta dropped the suit in February 2024. — [TechCrunch, Jan 24, 2024](https://techcrunch.com/2024/01/24/court-rules-in-favor-of-a-web-scraper-bright-data-which-meta-had-used-and-then-sued); [TechCrunch, Feb 26, 2024](https://techcrunch.com/2024/02/26/meta-drops-lawsuit-against-web-scraping-firm-bright-data-that-sold-millions-of-instagram-records/)
- [Court, via legal blog] X Corp. v. Bright Data (N.D. Cal., Judge Alsup) — [Technology & Marketing Law Blog, Jan 13, 2025](https://blog.ericgoldman.org/archives/2025/01/catching-up-on-the-heavyweight-scraping-battle-between-x-and-bright-data-guest-blog-post.htm):
  - **May 2024:** claims based on scraping were dismissed as preempted by the Copyright Act ([Proskauer](https://www.proskauer.com/release/proskauer-secures-dismissal-of-scraping-claims-against-bright-data)).
  - **Nov 26, 2024:** X was allowed to amend with claims based on how Bright Data accessed X's servers. These were trespass to chattels (X alleged it bought 10–20% more server capacity), fraud-based UCL, tortious interference and contract claims about server access. X was also allowed to add DMCA, CFAA and CDAFA claims. Contract claims based on the scraping itself were denied as preempted.
  - **Dec 17, 2024:** Bright Data filed antitrust counterclaims.
  - **Later status:** one secondary source says the case settled and was dismissed with prejudice in June 2025. I did not verify this ([Forage](https://forage.ai/blog/web-scraping-lawsuits/)).
- [Court, via press] Google v. SerpApi (N.D. Cal., No. 4:25-cv-10826-YGR) — [Search Engine Journal](https://www.searchenginejournal.com/court-dismisses-googles-dmca-claims-against-serpapi/583033/); [Search Engine Land](https://searchengineland.com/google-loses-key-dmca-claims-against-serpapi-in-scraping-lawsuit-483185); [Sigma Law Group, Nov 11, 2026](https://sigmalawgroup.com/blog/2026-11-11-google-serpapi-dmca-1201-dismissal/). Details come from search summaries; the Search Engine Land page returned 403.
  - **Jul 20, 2026:** the court granted SerpApi's motion to dismiss Google's DMCA claims.
  - **Nov 9, 2026:** a second ruling dismissed Google's amended §1201 anti-circumvention claims again, per secondary reports.
  - **Related case:** Reddit's suit against SerpApi, Oxylabs, AWMProxy and Perplexity (S.D.N.Y., filed Oct 22, 2025) reportedly remains pending.

### Inferences
- Price evidence leaves room for a small-team alert or briefing tier well below enterprise competitive-intelligence tools (about $30k) and GovSpend (about $11.6k). A narrow-vertical price of $100–$500/month is my inference, not an observed figure.
- For disclosure summaries and market digests:
  - keep content impersonal and general, with no portfolio-specific advice;
  - don't hold or tout the securities covered;
  - publish on a regular schedule.
  
  This is consistent with Lowe and the Seeking Alpha ruling.
- For data collection:
  - prefer official APIs and open government data;
  - avoid logged-in scraping (contract exposure, per hiQ);
  - avoid heavy request loads (trespass theory, per X v. Bright Data);
  - avoid circumventing technical controls (DMCA theory still being litigated in New York).

### Gaps
- Pricing and demand for SMB market-research reports, trend and sourcing reports, research-paper or patent digests, job-market analyses and dataset/API marketplaces: not found in this pass.
- Korean regulation of paid stock-information services (유사투자자문업 reporting rules and recent amendments): not verified.
- Pricing of Korean public-procurement alert services (나라장터 tender alerts): not found.
- Final status of X v. Bright Data and of Reddit v. Perplexity/SerpApi: not checked against court dockets.

## 7. Which models remain viable when an AI agent does most of the production (re-ranking and candidate table)

### Takeaway
Rank highest the models where AI handles data gathering and assembly while a business buyer pays for timeliness, relevance and accountability:
- narrow grant/RFP/tender alerts
- SMB competitor briefings
- a sponsor-funded B2B ecommerce-operator newsletter with a named human author
- practical AI workshops for SMB teams

Downgrade models that depend on Google organic clicks, or on marketplace distribution of generic AI output:
- baby affiliate/comparison sites and information blogs
- generic templates, prompt packs and skill packs
- KDP e-books
- faceless or templated video

### Cited Findings
- [Independent academic] After ChatGPT's release, Upwork freelancers in text-heavy work (such as copyediting and proofreading) saw about 2% fewer new monthly contracts and about 5% lower monthly earnings. Image-generation tools had effects of the same size on image work. Higher-quality, higher-priced freelancers saw larger declines. — [Brookings (Hui & Reshef), Jul 8, 2025](https://www.brookings.edu/articles/is-generative-ai-a-job-killer-evidence-from-the-freelance-market/)
- [Independent and vendor] Click losses from AI Overviews: Pew measured 8% vs 15% click rates; Ahrefs measured −34.5% to −58% CTR; Seer measured −61% (Section 1).
- [Mixed] Willingness to pay differs sharply by buyer. Business tools: Instrumentl $299–$999/month, GovSpend about $11.6k/year, Crayon/Klue about $30k/year (Section 6). Consumer digital: PromptBase median $5.99; Gumroad takes 10% + $0.50 (Section 4).
- [Official policy] Rules requiring a human role: YouTube (July 2025 and July 2026), Etsy (October 2026), Meta (December 2026), Medium (2024) (Section 1).

### Inferences
- Value moves away from producing text or images, which is commoditized and also faces declining freelance demand (Brookings), and toward three things: selecting and verifying information for a defined buyer, delivering it on time, and taking responsibility for it. These map well onto an AI-agent-plus-human-owner setup: the agent monitors and drafts, and the human picks the niche, checks accuracy, signs contracts and sells.
- The owner's comparative advantages fit B2B operator audiences: US DTC operating experience, Philippines contractor operations, and working Claude automations for ad copy, SEO/GEO audits, hiring screens and contractor agreements. Consumer-facing parenting content, by contrast, would conflict with the owner's own brand.
- Ideas that rely on Google organic traffic should be judged on whether they can survive without it, for example by building an email list first.

### Gaps
- Pricing for executive LinkedIn ghostwriting, podcast show notes and clips, corporate short-form scripts, web-novel planning help and guides for foreigners in Korea: not found in this pass (Upwork rate pages returned 403; search budget exhausted).
- Demand data for guides for foreigners in Korea (resident counts) and Korean web-novel platforms' AI policies: not found.
- YouTube RPM benchmarks and current YPP eligibility thresholds: not verified in this pass.

### Candidate idea table (validate / re-rank / replace / add)
Tier key: **A** = validated or upgraded; **B** = conditional; **C** = downgrade or replace. "Not found" means no evidence was located in this pass. The time-to-first-revenue column is my own estimate, not sourced.

| Idea (tier) | What the AI agent does | What the human does | Price or revenue benchmark (source) | Demand evidence | Competition / saturation | Main risk | Est. time to first revenue (inference) |
|---|---|---|---|---|---|---|---|
| **A — Grant/RFP/tender alert subscription for one narrow vertical** (upgrade) | Monitor official feeds and APIs; deduplicate, classify and match; write weekly digests and fit notes | Choose the vertical; check data-source terms; QA the matches; sell pilots; sign contracts | Instrumentl $299–$999/mo ([pricing](https://www.instrumentl.com/pricing)); GovSpend median $11,576/yr ([Vendr](https://www.vendr.com/buyer-guides/gov-spend)); BidNet $599–$1,999/yr ([Civic IQ](https://civiciq.com/blog/civic-iq-bidnet-direct-pricing)) | Incumbents sell at these prices; Instrumentl lists 36k+ active RFPs | High among broad incumbents (Instrumentl, GovSpend, GovWin, BidNet, BidPrime); lower in a narrow niche | Data-access terms and scraping law; liability for missed alerts; churn | 1–3 months to a paid pilot |
| **A — Weekly competitor briefings for SMB/DTC brands** | Track competitor sites, prices, launches, reviews and ad libraries; write summaries | Pick clients; interpret findings; QA; manage the relationship | Enterprise CI median $30,000/yr ([Vendr Crayon](https://www.vendr.com/buyer-guides/crayon), [Klue](https://www.vendr.com/buyer-guides/klue)); Groopit entry $12,000/yr ([G2](https://www.g2.com/products/groopit/pricing)); SMB price: not found | Enterprise buying volume (93 and 76 purchases in Vendr data) | Enterprise CI tools plus self-serve AI research tools (inference) | ToS/scraping exposure; buyers building it themselves with AI agents | 1–2 months |
| **A — Niche B2B newsletter for ecommerce/DTC operators, sponsor-led** (validate; sell to tool/SaaS sponsors) | Research, news triage, drafts, charts, list operations | Named author voice; original operator insight; sponsor sales; final edit | Ecommerce/DTC CPM median $52; B2B SaaS $112; tool sponsors about $90 for an ecommerce audience ([Newsletrix, vendor](https://newsletrix.com/blog/newsletter-sponsorship-rates-by-niche)); paid conversion 0.62% at $10/mo ([beehiiv via TP](https://tomorrowspublisher.today/news/just-six-in-1-000-free-newsletter-readers-become-paying-subscribers-beehiiv-data-543dbb101888/)) | Operator lists of 15k–28k sell sponsorships ([Workspace6](https://sponsor.workspace6.io/), [ECB](https://ecommercecoffeebreak.com/email-newsletter-sponsorship/)) | Several established DTC newsletters | Slow list growth; AI-detection stigma; depending on a few sponsors | 4–9 months to first sponsor |
| **A — Practical AI workshops for SMB teams (corporate AI training)** | Curriculum, exercises, custom examples, follow-up kits, assessments | Live delivery; sales; credibility; tailoring to each client | Maven workshops $200–$800; cohorts $800–$2,450 ([Maven Help](https://help.maven.com/en/articles/6732396-pricing-your-course)) | 83% priority vs 29% maturity ([2U](https://www.prnewswire.com/news-releases/new-2u-research-finds-83-of-employers-prioritize-ai-skills-but-only-29-have-mature-ai-capabilities-302901941.html)); US training spend $102.8B ([Training mag](https://trainingmag.com/2025-training-industry-report)) | Large L&D vendors and free vendor academies (not quantified) | Owner's time; proving outcomes | 1–2 months |
| **B+ — Cohort course on AI automation for shop owners** (merge with workshops; avoid self-paced) | Content, templates, Claude-skill assets, draft Q&A answers | Live sessions; community; marketing | Maven cohorts $800–$2,450; about $20k per cohort average (Maven, self-reported); Teachable Starter 7.5% fee ([Teachable](https://teachable.com/pricing)) | Gallup: 53% of employees use AI; 26% say their organization has a clear AI plan ([Gallup](https://www.gallup.com/699797/indicator-artificial-intelligence.aspx)) | Crowded "AI course" market (not quantified) | Marketing cost; refunds | 2–4 months |
| **B — 1:1 automation coaching / done-with-you setup** | Diagnostics; build automations; documentation | Sessions; scoping; accountability | Not found (Maven workshop prices as a proxy) | Same as corporate AI training | Freelancers and agencies | Doesn't scale; consumes owner's time | 2–6 weeks |
| **B — Corporate SEO / AI-search (GEO) content and visibility** | Research, drafts, schema, tracking of AI citations | Expert input; fact-checking; client management | Not found | Brands cited in AI Overviews get +35% organic clicks ([Seer](https://seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update)) | High; freelance writing demand falling ([Brookings](https://www.brookings.edu/articles/is-generative-ai-a-job-killer-evidence-from-the-freelance-market/)) | Scaled-content-abuse policy; client traffic shrinking under AI Overviews | 1–2 months |
| **B — Executive LinkedIn ghostwriting** | Drafts from interview transcripts; scheduling; analytics | Interviews; capturing the executive's voice; approvals; relationship | Not found | Not found | High (not quantified) | Authenticity backlash; AI detection | About 1 month |
| **B– — Corporate short-form video scripts** | Scripts, hooks, variants | Brand fit; client relationship | Not found | Not found | AI script tools (not quantified) | Commoditization | 2–6 weeks |
| **B– — Information YouTube channel with a human face/voice** | Research, scripts, editing, thumbnails, repurposing | On-camera presence or voice; expertise; AI disclosure | Not found | Not found | High | July 2025/2026 inauthentic-content rules; auto AI labels ([YouTube](https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/)) | 6–12+ months |
| **B– — Paid practitioner community** (works only on top of a newsletter audience) | Digests, resource curation, moderation drafts | Host; events; credibility | Subscriber LTV: community about $83 vs investing about $230 ([TP](https://tomorrowspublisher.today/news/just-six-in-1-000-free-newsletter-readers-become-paying-subscribers-beehiiv-data-543dbb101888/)) | Not found | Many Skool/Circle communities (not quantified) | Churn; needs an existing audience | 3–6 months after audience |
| **B– — Korean-learning worksheets / TOPIK materials** (sell via own store) | Draft worksheets, answer keys, audio scripts | Native-speaker/teacher verification; marketing | Not found; Gumroad fee 10% + $0.50 ([Gumroad](https://gumroad.com/pricing)) | TOPIK applicants 553,237 in 2025, +12% y/y ([Wikipedia/JoongAng](https://en.wikipedia.org/wiki/Test_of_Proficiency_in_Korean)) | Free resources and Etsy sellers (not quantified) | Accuracy; Etsy's October 2026 AI-instruction ban may apply | 1–3 months |
| **B– — Summaries of company disclosures (SEC EDGAR / Korea DART)** | Parse filings; summarize; send alerts | Editorial judgment; keep content impersonal; avoid trading conflicts | Not found | Not found | Many free and paid services (inference) | Investment-adviser rules (safe if within Lowe exclusion: [GT Law](https://www.gtlaw.com/en/insights/2024/8/no-need-for-seeking-alpha-to-seek-registration)); Korean rules unverified | 3–6 months |
| **C — Market-research reports (one-off)** | Desk research, synthesis, charts | Framing; verification; sales | Not found for SMB | Not found | AI deep-research tools (inference) | Liability for AI errors; price pressure | 1–3 months |
| **C — Trend and sourcing reports** | Track trends and suppliers; summarize | Sourcing judgment; supplier checks | Not found | Not found | Not quantified | Low willingness to pay; accuracy | 1–3 months |
| **C — Research-paper / patent digests** | Monitor and summarize | Domain curation | Not found | Not found | Free tools (not quantified) | Low willingness to pay | 2–4 months |
| **C — Public-data datasets / APIs** | ETL, cleaning, documentation, API | Licensing review; finding customers | Not found | Not found | Not quantified | Scraping and contract law ([Goldman blog](https://blog.ericgoldman.org/archives/2025/01/catching-up-on-the-heavyweight-scraping-battle-between-x-and-bright-data-guest-blog-post.htm)); maintenance | 3–6 months |
| **C — Job-market analysis** | Aggregate postings; analyze | Interpretation; sales | Not found | Not found | Not quantified | Data access; low willingness to pay | 3–6 months |
| **C — Tested baby-product comparison/affiliate site** (replace) | Research, drafts, price tracking | Hands-on testing, photos, disclosure | Amazon Baby 3.00%; registry bounty $3.00 ([Amazon](https://affiliate-program.amazon.com/help/node/topic/GRXPHT8U84RAYDXZ)); cuts of up to 50% in 2026 ([Adweek](https://www.adweek.com/media/amazon-associates-affiliate-rate-cuts-publishers/)) | Not found | High (not quantified) | AI Overview CTR losses; Amazon's April 2026 rules; conflict of interest with own brand; FTC | 6–12 months |
| **Add (replaces affiliate site) — Owned-media content hub for the owner's own DTC brand** | Content production built on human experience | Expertise; product testing; final review | Earns full product margin rather than a 3% commission (inference) | Not found | High | AI Overviews; scaled-content-abuse policy | 3–6 months (indirect revenue) |
| **C — Experience-based expert blog (ads/affiliate)** | Drafts; updates | First-hand experience | Not found | Not found | High | AI Overview CTR losses ([Pew](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)) | 6–12 months |
| **C — English guides for foreigners living in Korea** | Drafts; updates | Local verification | Not found | Not found | Not quantified | AI Overviews; weak monetization | 6–12 months |
| **C — Experience-based e-book (KDP)** | Drafts; formatting | Experience; AI disclosure | Not found | Not found | High | KDP AI disclosure and upload limits ([KDP](https://kdp.amazon.com/en_US/help/topic/G200672390)) | 1–3 months (low revenue) |
| **C — Web-novel planning assistance** | Plot and outline drafts | Creative direction | Not found | Not found | Not quantified | Platform AI policies unknown | Unknown |
| **C — Seller spreadsheet / Apps Script / website / pitch-deck templates; document/form packs** (lead magnets only) | Build and test templates | Real-world testing; support | Gumroad 10% + $0.50 (30% via Discover); Notion 8% + $0.40 ([Notion](https://www.notion.com/help/selling-on-marketplace)); earnings: not found | Not found | Etsy digital categories reported saturated (secondary) | Low price; Etsy AI rules | 2–6 weeks (small amounts) |
| **C — Prompt/workflow packs** | Write and test prompts | Curation | PromptBase median $5.99; 20% fee ([CartMango](https://cartmango.com/sell-ai-prompts/)) | Not found | Severe in generic categories (secondary) | Commoditization | 2–6 weeks (small amounts) |
| **C — Claude skill packs** (bundle with training/services instead) | Build skills | Domain workflows; support | Not found | Not found | Free official repository, 209k stars ([GitHub](https://github.com/anthropics/skills)) | Free alternatives | 1–2 months (bundled) |
| **C — Podcast show notes and clips** | Transcripts, notes, clip selection | QA; client management | Not found | Not found | Automated tools (not quantified) | Commoditization | 2–6 weeks |
| **C — Tutoring (AI-assisted)** | Practice material; feedback drafts | Live tutoring | Not found | Chegg subscribers −31% in Q1 2025 ([The Star/Reuters](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry)) and −40% later ([Zacks](https://ru.tradingview.com/news/zacks:20899157a094b:0-chegg-turns-to-ai-for-efficiency-enough-to-offset-subscriber-decline)); 45% layoffs ([Fortune](https://fortune.com/2025/10/28/chegg-layoffs-ceo-dan-rosensweig-poster-child-ai-slashing-staff-shares/)) | AI tutors (not quantified) | AI substitution | 2–6 weeks |
| **Add (hypothesis) — Korean-language briefing on US DTC/Shopify operations for Korean brands entering the US** | Research, translation, digests | Operator insight; network; sponsor sales | Same newsletter benchmarks as above | Not found | Not quantified | Niche size unknown | 4–9 months |

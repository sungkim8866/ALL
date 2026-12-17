# Software products a solo/small operator can build mostly with AI coding agents (2025–2026): economics and distribution by channel

Research date: 2026-12-17. Second (deeper) pass.

Evidence labels used below:
- **[Primary]**: the platform's own documentation, policy or announcement.
- **[Independent]**: third-party tracker, journalist or analyst with no direct stake in the claim.
- **[Vendor]**: a company describing its own product or a market it sells into.
- **[Anecdotal]**: a founder's self-reported numbers.
- **[Community]**: developer-forum posts (not staff unless stated).
- **(search summary)**: the figure came from a search-results summary. The page itself was not opened, so verify it before relying on it.

Method note: the shared WebSearch budget ran out partway through this pass. After that, only known URLs were fetched directly. Items marked "not found" may have been findable with more searching.

---

## 1. Shopify App Store: revenue share and registration, number of apps, approval and Built for Shopify (BFS), pricing, installs and churn, and cannibalization by native features

### Takeaway
Shopify's cut is no longer the constraint. Shopify takes 0% of the first US$1M of lifetime app revenue (counted from 2025-01-01) and 15% above that. On top of that are a 2.9% processing fee and a one-time US$19 registration fee. Distribution is the constraint:
- About 30.5k apps were live on 2026-09-30, and 5,681 launched in Q3 2026 alone.
- Only 18.3% of live apps ever reach 10 reviews.
- Revenue is extremely concentrated.
- Quarterly removals jumped to about 5.9%.
- Shopify keeps shipping free native features (Magic, Flow-to-Google-Sheets, Agentic Storefronts/Catalog, Sidekick) that erase simple utility niches.

### Cited Findings

**Revenue share and registration (verified)**
- Standard rate: 0% on the first US$1,000,000 of lifetime gross app revenue and 15% above it. The threshold "doesn't reset each year", and "Only revenue earned on or after January 1, 2025 counts toward this threshold." [Primary] [shopify.dev revenue share (page undated; fetched 2026-12-17)](https://shopify.dev/docs/apps/launch/distribution/revenue-share)
- The 0% tier doesn't apply to companies that earned ≥US$20,000,000 through the App Store in the prior calendar year, or that have gross company revenue ≥US$100,000,000. They pay 15% on all app revenue. [Primary] [same page](https://shopify.dev/docs/apps/launch/distribution/revenue-share)
- Registration is a one-time US$19 fee per Partner account. It is required to distribute to multiple merchants through the App Store and is not required for single-merchant custom apps. All Associated Developer Accounts must be linked, and their revenue is pooled toward the US$1M. [Primary] [same page](https://shopify.dev/docs/apps/launch/distribution/revenue-share)
- Revenue share is calculated on gross, not net, sales ("Refunds aren't taken into account"). "All billing is subject to a 2.9% processing fee and applicable sales tax." Some sales also incur an additional Regulatory Operating Fee. [Primary] [same page](https://shopify.dev/docs/apps/launch/distribution/revenue-share)
- History:
  - Shopify's changelog, posted **2025-04-24**, says that during the pandemic Shopify "introduced an exemption on the first $1M earned each year." It is now sunsetting that annual reset in favour of a lifetime US$1M exemption.
  - The Partner Program Agreement updates took effect **2025-06-16**.
  - Rationale given: "The additional revenue collected will fund tools, infrastructure, and innovation that benefit developers at every stage."
  - [Primary] [Shopify changelog](https://shopify.dev/changelog/update-to-shopifys-app-developer-revenue-share)
- Press framed the change as a rollback, and developers said they would have to re-evaluate their 2026 budgets. (search summary) [BetaKit](https://betakit.com/shopify-app-developers-will-no-longer-be-exempt-from-sharing-their-first-1-million-usd-in-revenue-every-year/)
- Billing rule: "All apps published on the Shopify App Store are required to use a Shopify provided billing solution." The options are:
  - Shopify App Pricing: free, monthly and annual recurring, and usage-based plans.
  - Manual Pricing via the Billing API: recurring, usage and one-time charges.
  - The page describes no off-platform (e.g., direct Stripe) exception. [Primary] [shopify.dev billing](https://shopify.dev/docs/apps/launch/billing)

**Number of apps (sources conflict; counting methods differ)**
- Shopify (**2026-04-28**) reported "more than 21,000 apps and counting live in the app store." It also said Shopify "paid out more than $1.3 billion to the developers who build across its ecosystem" last year, and that "active app installs across the ecosystem climbed nearly 20 percent." Note that the US$1.3B covers ecosystem developers generally, not apps only. [Primary/Vendor] [Shopify News](https://www.shopify.com/news/billion-dollar-ecosystem)
- LetsMetrix Shopify App Market report, **Q3 2026** (data to 2026-09-30) [Independent tracker] [LetsMetrix](https://letsmetrix.com/reports/shopify-app-market):
  - Live apps: 30,485, up 22.1% from 24,968 in Q2. Total ever listed: 39,538.
  - New launches: 5,681 in Q3, 5,558 in Q2 and 1,875 in Q1 2026. The report notes Q1 "may reflect wider crawl coverage."
  - Removals: 1,471, up from 461. The quarterly removal rate rose to about 5.9% from about 2.3%.
  - Store-wide survival: 77.1%.
- A forum post (2026-10-05) citing LetsMetrix gave 30,649 apps from 18,763 vendors and said "around 1,600 apps" were added in a single month. Most new apps landed in categories that "already hold over 1,000 apps each." [Community] [Shopify dev forum](https://community.shopify.dev/t/the-shopify-app-store-just-added-around-1-600-apps-in-a-single-month/38298)
- A forum post (2026-10-29) based on X screenshots claims "Half of the apps have been released in 2026" and "80% of the apps launched in 2026 do not have a single review." These claims are unverified. [Community] [Shopify dev forum](https://community.shopify.dev/t/the-app-store-is-dead-backed-by-numbers/39176.md)
- Barn2 collected 4,438 app listings on 2026-09-07. Only 2,113 were measurable on Store Leads and 1,675 had price data. Treat this as a sample, not the full store. [Independent analysis by a competing app developer] [Barn2, 2026-10-19](https://barn2.com/blog/shopify-app-store-saturation/)

**Approval and Built for Shopify**
- BFS thresholds:
  - At least 50 net installs from active shops on paid plans.
  - At least 5 reviews.
  - A minimum recent rating (no number given).
  - Admin Web Vitals at the 75th percentile: LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms, with at least 100 calls over 28 days.
  - Storefront Lighthouse score may not drop by more than 10 points.
  - Carrier-rate apps: p95 ≤500 ms and ≤0.1% failures.
  - [Primary] [BFS requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements)
- A Shopify staff member (KyleG-Shopify, **2026-11-09**) listed BFS benefits as "App recommendations in Sidekick", the App Store homepage, the admin "Picked for you" modal and "a search ranking boost". He added: "I wouldn't say it's a ticket to the top 3." [Primary staff reply on forum] [Shopify dev forum](https://community.shopify.dev/t/is-the-bfs-badge-becoming-the-ticket-into-sidekick-s-top-3/39424)
- Among apps with 20+ reviews, BFS apps survive at 96.9% versus 71.9% for non-badged apps (1,321 active BFS apps in that pool). Badged apps gain about 8× the non-badged median review pace. The forum author suggests about half the survival gap may be a selection effect. [Independent tracker] [LetsMetrix](https://letsmetrix.com/reports/shopify-app-market); [forum](https://community.shopify.dev/t/is-the-bfs-badge-becoming-the-ticket-into-sidekick-s-top-3/39424)
- Platform deadlines create a maintenance burden:
  - All public apps must use expiring offline access tokens by **2027-01-01**.
  - Script tags stop running on storefronts on **2027-03-01**. Apps have been unable to create or update them since 2026-10-01.
  - [Community, 2026-10-19] [forum](https://community.shopify.dev/t/two-shopify-deadlines-land-9-weeks-apart-in-q1-2027-i-think-a-lot-of-apps-won-t-make-it-past-them/38711)
- The **2026-11-20** allowlist deadline triggered a delisting wave: "thousands pulled" and "only about 166 apps have returned this month." One delisted app was a live digital-downloads app with 887 reviews. [Community, 2026-11-25, LetsMetrix data] [forum](https://community.shopify.dev/t/the-shopify-delisting-was-mostly-long-tail-three-days-on-it-pulled-a-live-app-with-887-reviews/40103)
- Clone pressure:
  - One developer reports "almost 1 new copy per month" of their apps. [Anecdotal]
  - According to a forum account, Shopify said at a Partner Town Hall that it would take duplicated and "vibe-coded" apps seriously. No figures were given. [Community]
  - [forum](https://community.shopify.dev/t/the-shopify-app-store-just-added-around-1-600-apps-in-a-single-month/38298)

**Typical pricing**
- Pricing models: 38% freemium, 34% paid only, 28% free only. [Independent tracker] [LetsMetrix Q3 2026](https://letsmetrix.com/reports/shopify-app-market)
- Median monthly price of paid apps by category: Chat $57.33, Analytics $37.66, Inventory optimization $26.66, Discounts $15, Cart customization $9.99. [same](https://letsmetrix.com/reports/shopify-app-market)

**Revenue outcomes (estimates; the author says each could be off by 2× either way)**
- The middle app of the 1,675 priced and measurable apps earns "somewhere between $2,500 and $5,200 a month, before Shopify's cut." [Independent] [Barn2](https://barn2.com/blog/shopify-app-store-saturation/)
- The top 16 apps take 40.6% of estimated revenue and the top 83 take 72.2%. Half of all apps share 0.6%. [Barn2](https://barn2.com/blog/shopify-app-store-saturation/)
- Median monthly revenue by app-age quintile runs from $191 (youngest fifth) to $19,098 (oldest fifth). [Barn2](https://barn2.com/blog/shopify-app-store-saturation/)

**Installs, reviews and churn**
- Share of live apps reaching review milestones: 10 reviews 18.3% (5,569 apps), 50 reviews 8.6%, 100 reviews 6.0%. [LetsMetrix](https://letsmetrix.com/reports/shopify-app-market)
- Among apps with 20+ reviews: median 68 lifetime reviews, top 10% at 552, top 1% at 3,754. The median pace is about 3 reviews per month. [LetsMetrix](https://letsmetrix.com/reports/shopify-app-market)
- "The typical app loses about four shops for every ten it gains over a year" (Store Leads, 12 months to August 2026). [Barn2](https://barn2.com/blog/shopify-app-store-saturation/)
- Apps per 1,000 Shopify shops rose from 5.5 (July 2023) to 8.8 (2026). The app count grows more than 28% a year, while shop count grows 10–14% a year. [Barn2](https://barn2.com/blog/shopify-app-store-saturation/)
- The median age at which developers abandon an app fell from 716 days to 567. [Community citing LetsMetrix, 2026-10-15] [forum](https://community.shopify.dev/t/shopify-app-removals-doubled-to-5-9-of-the-store-last-quarter-but-the-survival-rate-went-up/38614)

**Cannibalization by native features**
- **Shopify Magic product descriptions.** Merchants can generate descriptions in the product editor, in all Shopify-supported languages, on desktop only. Shopify's wording on price conflicts: the Help Center says the AI tools are free regardless of plan, while a Shopify blog says the feature is "included for free in your paid Shopify plan." (search summary) [Help Center](https://help.shopify.com/en/manual/products/details/product-descriptions/shopify-magic); [Shopify blog](https://www.shopify.com/blog/ai-product-descriptions)
- **Shopify Flow Google Sheets action.** Flow natively includes "Add row to spreadsheet", which "adds a single row of data to a Google Sheets spreadsheet". Getting one row per line item requires a For each loop. [Primary] [Help Center](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/add-row-to-spreadsheet)
  - Community answers conflict on whether line-item loops work. [Community, search summary] [forum](https://community.shopify.com/t/shopify-flow-export-orders-to-google-sheets-one-liner-per-order-even-if-multiple-products-ordered/391150)
  - Zapier and Workato also offer ready-made order-to-Sheets templates. [Zapier](https://zapier.com/apps/google-sheets/integrations/shopify/255606802/create-google-sheets-rows-for-new-shopify-orders)
- **Agentic Storefronts** (Winter '26 Edition, **2025-12-10**). "Shopify Catalog will syndicate and surface your products to AI chats everywhere," naming ChatGPT, Perplexity and Microsoft Copilot. Merchants remain the merchant of record and can toggle each platform. The Edition contained "150+ features." [Primary] [Shopify News](https://www.shopify.com/news/winter-26-edition-agentic-storefronts)
  - ChatGPT eligibility is "Any merchant in Shopify Catalog who sells to US buyers, regardless of store location." An "Agentic plan" lets brands that don't use Shopify for ecommerce add products to Catalog. (search summary) [Shopify Agentic Storefronts](https://www.shopify.com/ng/chatgpt)
  - Shopify's in-ChatGPT purchase flow uses an in-app browser, as reported on 2026-03-25. (search summary) [Digital Commerce 360](https://www.digitalcommerce360.com/2026/03/25/shopify-brands-shoppable-inside-chatgpt-integration/amp/)
- **Sidekick.** It recommends apps (see the staff reply above). Secondary blogs say Sidekick can build custom apps, create Flow workflows and generate ShopifyQL reports, and that Sidekick App Extensions opened to third-party apps. Their dates conflict, so this is unverified. (search summary) [Atlantic Works](https://atlanticworks.ca/blog/shopify-sidekick-ai-copilot-canada); [what.digital](https://what.digital/shopify-winter-edition-2026-new-features/)
- **Other native features** named in secondary recaps: Rollouts (A/B testing), Shopify Subscriptions and heatmaps. Unverified. (search summary) [Retainful](https://www.retainful.com/blog/shopify-winter-release); [tante-e](https://tante-e.com/en/blogs/tante-e-blog/shopify-editions)

### Inferences
- For a solo operator, Shopify's revenue share is effectively zero for years. The real platform costs are the 2.9% processing fee, being locked into Shopify billing, and the maintenance forced by platform deadlines (2027-01-01 and 2027-03-01).
- The bottleneck is discovery. Supply is growing about 5,600 apps per quarter, much of it apparently AI-built, and fewer than 1 in 5 live apps reaches 10 reviews. Sidekick and search both favour BFS. A new app therefore needs a credible plan to reach 50 paid-plan net installs and 5 reviews quickly.
  - The owner's own store and DTC-founder network are a real advantage for seeding the first installs and reviews.
- Thin "data plumbing" or AI-text utilities (orders-to-Sheets, description or title generators) are the most exposed to Shopify-native features and to clones. Niches requiring domain or regulatory knowledge are less exposed.
- Barn2's age data (youngest quintile median of about $191/month) implies a realistic first-year app business is a few hundred dollars a month unless it hits a niche. The US$2.5–5.2k "middle app" figure describes surviving, measurable apps, not new ones.

### Gaps
- No official count of public apps; Shopify only says "more than 21,000" as of April 2026.
- Average App Store review time and rejection rate: not found.
- Store-wide install distribution (as opposed to review-based proxies): not found.
- Whether Shopify acts as merchant of record and remits sales tax on app charges: not verified.
- How Sidekick ranks app recommendations, and what share go to BFS apps: not found.
- Whether a multi-merchant SaaS can legitimately be distributed off-store (merchant-created custom apps or Dev Dashboard tokens) and so avoid Shopify billing: not verified.

---

## 2. ChatGPT apps (renamed "plugins" on 2026-07-09): monetization rules, discoverability, usage and revenue data

### Takeaway
ChatGPT is a distribution surface, not a store:
- Plugins may sell **physical goods only**, through external checkout on the developer's own domain.
- Digital goods, subscriptions, tokens and credits, ads, and even promoting upgrades are prohibited inside the plugin.
- No revenue-share program exists, and no per-app usage data is public.
- The directory had about 2,000–2,600 listings in August 2026, and 95.6% of developers list a single app.

For the owner, Shopify's Agentic Storefronts already makes the physical catalogue shoppable in ChatGPT, so a ChatGPT app is useful only as a free front end for a SaaS billed elsewhere.

### Cited Findings
- **Timeline:**
  - Apps inside ChatGPT and the Apps SDK launched in early October 2025. (search result) [TechCrunch, 2025-10-06](https://techcrunch.com/2025/10/06/openai-launches-apps-inside-of-chatgpt)
  - Third-party submissions and the App Directory opened around 2025-12-17; sources disagree on the date. (search summary) [VentureBeat](https://venturebeat.com/technology/openai-now-accepting-chatgpt-app-submissions-from-third-party-devs-launches)
  - OpenAI's help center says the app directory migrated to a **Plugin directory on 2026-07-09**, shared with Codex. A plugin is a container for skills, apps and app templates. (search summary) [OpenAI Help Center](https://help.openai.com/en/articles/11487775-connector)
- **Submission guidelines** (current page, undated) [Primary] [OpenAI app submission guidelines](https://developers.openai.com/apps-sdk/app-submission-guidelines):
  - Commerce: "plugins may conduct commerce only for physical goods."
  - Digital products: "Selling digital products or services—including subscriptions, digital content, tokens, or credits—is not allowed."
  - Upgrades: "Plugins must not display subscription plans, initiate new subscriptions, or promote upgrades." A plugin may link to an informational plan page but not to a checkout or transactional page.
  - Checkout: "Plugins should use external checkout, directing users to complete purchases on your own domain." No other third-party checkout may be embedded while Instant Checkout is in beta for select marketplace partners.
  - Pricing in ChatGPT must not be worse than on the developer's own site.
  - Ads: "Plugins must not serve advertisements and must not exist primarily as an advertising vehicle."
  - Eligibility: "All plugin submissions must come from verified individuals or organizations." Plugins must suit ages 13–17, authenticated MCP plugins need a demo account, and collecting card data (PCI), protected health information (PHI), government IDs or credentials is barred.
- **Monetization doc** [Primary] [OpenAI monetization docs](https://developers.openai.com/apps-sdk/build/monetization):
  - External checkout is the "recommended" and "generally available" option.
  - "current approval is limited to plugins for physical goods purchases."
  - The ChatGPT payment sheet is in private beta, "limited to select marketplaces today." Supported PSPs are Adyen, Checkout.com, Fiserv, PayPal, Stripe and Worldpay.
  - Receiving raw payment credentials through the Agentic Commerce Protocol's Delegate Payment endpoint requires PCI DSS Level 1.
  - No fees or revenue share are mentioned.
- A September 2026 report says digital goods are still off-limits and quotes a developer-forum reply that apps monetizing digital products cannot be submitted. (search summary) [for.you.com](https://for.you.com/posts/chatgpt-apps-sdk-monetization-digital-goods-still-off-limits-f7eaec22)
- **DevDay (2026-09-29)** [Vendor recap by an MCP hosting firm] [Alpic](https://alpic.ai/blog/openai-dev-day-2026-from-personal-agents-to-new-distribution-possibilities):
  - "Sign in with ChatGPT" lets users spend tokens included in their ChatGPT subscription inside third-party apps. It launched with 16 partners. The developer avoids the initial token cost, and no direct payout to developers was described.
  - Plugin extensions add richer UI on top of MCP Apps.
  - ChatGPT can surface a relevant plugin within a conversation.
  - An enterprise Marketplace launched with 30+ partners, purchasable from OpenAI commitments.
- No new revenue-share terms were announced at DevDay. (search summary) [Superframeworks](https://superframeworks.com/articles/openai-devday-2026-review-for-founders)
- **Directory size** (sources conflict):
  - Census [Independent] [Nicolas Sitter census](https://www.nicolassitter.com/research/mcp-apps-census-2026):
    - 2,049 apps in the anonymous view across 85 countries (2026-08-05); the US view showed 1,891. Logged-in trackers count about 2,500–2,572.
    - Of 1,642 detailed plugins, 139 ship skills.
    - Category shares: Business & operations 24.3%, Productivity 23.2%, Travel 13.9%, Finance 12.8%, Developer tools 7.7%.
  - 2,289 apps from 2,007 developers (August 2026), with 95.6% of developers listing exactly one app and 34 apps built by OpenAI. (search summary) [node8](https://node8.ai/state-of-chatgpt-apps)
  - Higher, unverified counts: 4,200+ (September 2026) [bigideasdb](https://bigideasdb.com/chatgpt-app-ideas). An undated X post claims 8,495 ChatGPT versus 8,478 Claude listings, with 1,020 ChatGPT additions in a week [X](https://x.com/stretchcloud/status/2117590615433060752).
- **Usage and revenue:** the census found no monetization data for either platform and no published per-app usage figures for ChatGPT. [Nicolas Sitter census](https://www.nicolassitter.com/research/mcp-apps-census-2026)

### Inferences
- **Physical goods:** a Shopify merchant gets ChatGPT distribution through Catalog/Agentic Storefronts with no app to build. A merchant-built ChatGPT commerce app is redundant for the owner's own products.
- **Software:** a ChatGPT plugin can only be a free front end. It cannot even link to the checkout page, so conversion must happen on the developer's own site after sign-up. It belongs as an acquisition channel for a SaaS, not as a revenue line.
- "Sign in with ChatGPT" may lower AI inference costs for the developer, but nothing shows it creates developer revenue.

### Gaps
- Any revenue or usage data for individual ChatGPT apps or plugins: not found.
- When (or whether) digital goods or subscriptions will be allowed: not found.
- Official directory counts from OpenAI: not found.
- The payout mechanics, if any, of "Sign in with ChatGPT": not found.

---

## 3. Anthropic/Claude ecosystem (directory, plugins, skills, connectors, Marketplace) and MCP monetization reality

### Takeaway
- **No paid path for independent developers.** Anthropic's directory gives plugins and MCP connectors free distribution and usage analytics. It has no paid path for independent developers, and ads and paid placement are banned. The only "buy" lane, Claude Marketplace's "Agents and products", is paid from enterprise committed spend and is populated by large partners.
- **No standalone skill listings.** Skills can't be listed on their own, only inside a plugin bundle.
- **MCP monetization outside Anthropic is nascent:**
  - Two or three marketplaces with vendor-claimed 85/15 or 80/20 splits.
  - x402 micro-payment volume of tens of millions of dollars, much of it wash or test traffic, with a small AI-agent share.
  - New servers earning about nothing, by their creators' own accounts.

### Cited Findings
- **Directory publishing rules** [Primary] [Claude docs: Publish to the directory](https://claude.com/docs/directory/publish.md):
  - "Anyone on a paid Claude plan can submit, there's no partner program to apply to first, and Anthropic checks each submission before it's listed." Eligible plans are Pro, Max, Ultra, Team and Enterprise; "Free accounts can't submit."
  - Two submission types: a **plugin bundle** (from a GitHub repository that must be public before going live) and an **MCP connector** (a remote server URL).
  - "Skills aren't a submission type on their own. Put them in a bundle."
  - Desktop-extension (MCPB) listings are deprecated.
  - Connectors are listed as Community by default, and Anthropic may escalate one to Verified.
  - Published plugins get a Usage tab: installs, versions, skill and MCP runs, and error rates.
  - For a Verified connector, "you can add Claude as a sign-in option, so that people can sign up for your product while they connect."
  - Nothing on the page covers pricing or paid plugins.
- The self-service submission portal became generally available on **2026-09-25**. (search summary) [Claude changelog](https://claude.com/changelog/claude-directory-submission-portal)
- **Claude Marketplace page** [Primary] [claude.com/marketplace](https://claude.com/marketplace):
  - Sections: Plugins; "Agents and products: Purchase Claude-powered software from our partners", which "can count toward your existing Anthropic commitment"; and Service partners.
  - No revenue share or listing fee is stated.
  - The directory docs say "there's no separate Claude Marketplace submission" for plugins. [Claude docs](https://claude.com/docs/directory/publish.md)
- **Marketplace launch:** **2026-09-23**, with named partners:
  - Connectors and plugins: Atlassian, Google, Microsoft, Notion, Salesforce.
  - Agents and products: CrowdStrike, Cursor, Harvey, Hebbia, Legora, Lovable, Snowflake.
  - Services: Accenture, BCG, Deloitte.
  - The usable share of commitment is not published. [Independent explainer] [AI Codex](https://www.aicodex.to/articles/claude-marketplace)
  - One source dates the launch to 2026-03-06 (conflict). (search summary) [Fastero](https://fastero.com/blog/claude-marketplace)
- **Directory policy** (page dated **2026-10-27**) [Primary] [Anthropic Software Directory Policy](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy):
  - Prohibits software that "serves advertisements, sponsored content, paid product placements."
  - Prohibits software that "transfers money or other financial assets" or "executes financial transactions autonomously … without human-in-the-loop safeguards."
  - "We do not generally allow cryptocurrency software."
  - Data minimization: software "must not collect extraneous conversation data."
  - Silent on whether a listing may require a paid account on the developer's service.
- **Directory size and concentration** [Independent] [Nicolas Sitter census](https://www.nicolassitter.com/research/mcp-apps-census-2026):
  - 1,375 Claude connectors on 2026-08-03: 768 community, 598 partner and 9 Anthropic.
  - Of the top 50 by popularity, 47 are partner and 3 are Anthropic; **0 are community**.
  - Connectors added per month: 73 (November 2025), 270 (June 2026), 584 (July 2026).
- Later counts conflict:
  - 1,071 connectors on November 5. [Dirjournal](https://www.dirjournal.com/blogs/claude-connectors-list)
  - About 1,300 connectors and 650+ plugins in early December. [Blastra](https://blastra.io/guides/claude-connectors-directory/)
  - "2,000+" connectors and plugins combined at launch. [Pondero](https://pondero.ai/news/2026-09-25-anthropic-claude-marketplace/)
  - All three are search summaries.
- **MCP server supply:**
  - PulseMCP lists **21,410** MCP servers. The snapshot is undated; its newest listing is dated 2026-06-20. [Independent directory] [PulseMCP](https://www.pulsemcp.com/servers)
  - MCP Marketplace's blog teases a 2026-12-05 post citing "73,707 MCP servers", 17.8% with high or critical security findings. Not verified. [Vendor] [MCP Marketplace](https://mcp-marketplace.io/blog/state-of-mcp-monetization-2026)
- **Paid MCP marketplaces** (MCP Marketplace's own blog, **2026-03-03**) [Vendor] [MCP Marketplace](https://mcp-marketplace.io/blog/state-of-mcp-monetization-2026):
  - Of 8 directories, only MCP Marketplace (creator keeps 85%, Stripe Connect, license keys) and Apify (80/20, unverified) support paid listings. MCPize is rated "partial".
  - Anthropic Connectors, mcp.so, Smithery, PulseMCP and Glama have no paid listings.
  - Suggested prices: $5–25 one-time or $5–50 per month. No revenue figures are given.
- **MCPize anecdotes and terms** [Anecdotal] [DEV post 1](https://dev.to/sai_93caeceb4f6a4d9969910/i-monetized-my-mcp-server-on-mcpize-tier-structure-stripe-connect-real-numbers-4jhf):
  - A creator reports MCPize takes 15% (creator keeps 85%).
  - The creator's tiers: Free, $9, $29 and $99 per month, with $0.005 per request in overage.
  - "I have zero subscribers at publish time" (April 2026).
  - Claimed comparables: an AWS security-auditor MCP at $149/month with 82 subscribers and "roughly $8,500/mo" (the arithmetic doesn't reconcile), and a $29/month server at about $4,200/month.
  - MCPize also promoted a locked 85% share for servers that activate x402 before June 10. (search summary) [Vendor] [MCPize blog](https://mcpize.com/blog/x402-pay-per-call-live)
- **x402 volume** (sources conflict sharply):
  - About 75M transactions and about $24M over the past 30 days, an average of about 32¢, with about 94,000 buyers and 22,000 sellers. These figures come from x402.org's own homepage. [Independent journalism quoting self-reported data] [CoinDesk, 2026-07-15](https://www.coindesk.com/tech/2026/07/15/visa-mastercard-and-ripple-join-the-standard-letting-ai-agents-pay-in-stablecoins)
  - Earlier headline: "demand is just not there yet". [CoinDesk, 2026-03-11](https://www.coindesk.com/markets/2026/03/11/coinbase-backed-ai-payments-protocol-wants-to-fix-micropayment-but-demand-is-just-not-there-yet)
  - Figures from search summaries; pages not opened: [qatom](https://www.qatom.ai/learn/x402-in-2026); [x402-tools](https://x402-tools.com/blog/x402-volume-what-is-real); [Startup Fortune](https://startupfortune.com/ai-agents-have-moved-over-200-million-payments-on-x402-but-half-may-be-fake/)
    - Visa/Artemis wash-adjusted volume: about $15M across about 109.6M transactions through 2026-04-21, later about $19M.
    - About 4,000 wallets made about 90% of spending.
    - TRM Labs: only 0.6%–7.5% of screened x402 commerce came from AI agents.
  - Paymentscan: 8.13M payments and $15.9M through verified facilitators in November 2026. (search summary) [Paymentscan](https://paymentscan.xyz/agentic/x402)
- **Self-hosted x402 seller (April 2026)** [Anecdotal] [DEV post 2](https://dev.to/sai_93caeceb4f6a4d9969910/listing-on-mcpize-the-official-mcp-registry-while-routing-payments-outside-the-marketplace-how-2al8):
  - Prices from $0.005 to $0.25 per call.
  - Stripe's "roughly 2.9% + $0.30" is about 50× those per-call prices, whereas x402 costs a 0% platform fee and about 0.5% gas.
  - No revenue reported.
- **Korean public-data MCP servers already exist as free open source** (search summary) [fieldcure](https://github.com/fieldcure/fieldcure-mcp-publicdata); [koomook](https://www.typingmind.com/mcp/koomook-data-go-mcp-servers); [korean-public-data-mcp](https://glama.ai/mcp/servers/g1n72k17uv); [vivory-mcp-korea](https://pypi.org/project/vivory-mcp-korea/); [mcportal](https://socket.dev/pypi/package/mcportal):
  - fieldcure-mcp-publicdata: a gateway to 80,000+ data.go.kr APIs.
  - koomook data-go-mcp-servers: one server per Korean public API.
  - korean-public-data-mcp: weather, real-estate transactions, air quality, interest rates and business-registration checks, with a hosted endpoint.
  - vivory-mcp-korea: 51 tools across 14 sources, including KOSIS, BOK, DART, KMA and MOLIT.
  - mcportal: converts data.go.kr API specs into MCP servers.
- **Korean courier tracking:** Delivery Tracker (Joywide Inc.) sells a cloud or self-hosted tracking API with an open-source core. Carriers and pricing aren't shown on the landing page. [Vendor] [tracker.delivery](https://tracker.delivery/)

### Inferences
- Claude skill or plugin packs can't be sold through Anthropic. Selling them off-platform (e.g., Gumroad or Paddle) is possible, but skills are plain files that are easy to copy. They are best used as free lead magnets for services or a SaaS.
- **"Sign in with Claude"** on a Verified connector is the most valuable Anthropic mechanism for a small operator, as a sign-up funnel. Verification is at Anthropic's discretion, and community connectors are absent from the top 50.
- **A paid Korean-data MCP server is a poor standalone business.** Free open-source substitutes exist, the directories don't support payments, and real agent-to-tool payment volume is small.

### Gaps
- Requirements and fees for listing in "Agents and products": not found.
- Any Anthropic revenue-share or paid-plugin program for non-partners: no evidence found that one exists.
- How Claude supports MCP Apps (interactive UI): not verified this pass.
- Ecosystem-wide count of paid versus free MCP servers: not found. A vendor-blog claim that under 5% of servers earn any revenue could not be traced to data.
- Audited earnings from MCP Marketplace, MCPize or Apify creators: not found.

---

## 4. Chrome Web Store and Google Workspace Marketplace monetization

### Takeaway
Neither store processes payments. Chrome Web Store payments ended 2021-02-01, and Workspace Marketplace payments are handled by developers directly. Builders therefore bring their own billing: Stripe, ExtensionPay (5% plus Stripe fees) or a merchant of record (MoR).

Both catalogues are long-tail:
- Chrome has about 290k–384k extensions; the median extension has about 11 users, and 7.8% reach 1k users.
- Workspace add-ons show anecdotal outcomes of $1.6k–$9k MRR when they fix one specific data workflow.

### Cited Findings
- **Chrome Web Store payments deprecation:** announced September 2020, with all payments disabled by 2021-02-01. Developers may still monetize through third parties. (search summary) [Chrome for Developers](https://developer.chrome.com/webstore/cws-payments-deprecation)
- **Chrome policies:**
  - Products that need payment for basic functionality must say so in the listing description, and the developer, not Google, is the seller. (search summary) [CWS Program Policies](https://developer.chrome.com/docs/webstore/program-policies/policies)
  - The Developer Agreement allows extensions to act as access points to paid services. (search summary) [CWS Developer Agreement](https://developer.chrome.com/docs/webstore/program-policies/terms)
  - A **2026-07-01** update requires all data collection to be prominently disclosed in the extension's user interface, with enforcement from **2026-08-01**. Data must be strictly necessary to the extension's single purpose, and a two-step verification requirement to publish was added. (search summary) [CWS policy updates 2026](https://developer.chrome.com/blog/cws-policy-updates-2026)
  - A June 2026 forum thread reports claims that the store has removed extensions with subscription monetization. Unverified. (search summary) [Chromium Extensions group](https://groups.google.com/a/chromium.org/g/chromium-extensions/c/LUeUGdbQVHk/m/AjH424g2AAAJ)
- **Chrome extension statistics** (profitable.app, updated **2026-12-04**) [Independent tracker] [profitable.app](https://profitable.app/chrome/stats):
  - 383.6K live extensions, 2.5B installs and "well over 100,000" developers.
  - Median 11 users per extension. 7.8% (29.7K) reach 1K+ users and 0.5% (2K) reach 100K+.
  - More than half have no rating, and 22.4% haven't been updated in 2+ years.
  - Counts conflict: Chrome-Stats showed 289,967 on 2026-07-29, and profitable.app itself showed 292.5K on 2026-06-08. The jump to 383.6K likely reflects changed crawl coverage. (search summary) [Chrome-Stats](https://chrome-stats.com/extension-stats)
- **ExtensionPay:** a 5% transaction fee, built on Stripe, supporting subscriptions and one-time payments with Stripe Tax. It claims "Developers have now made over $800,000 with ExtensionPay!" cumulatively, and one testimonial cites about $4,000 in annual subscriptions for a single extension. [Vendor] [ExtensionPay](https://extensionpay.com/)
- **Workspace Marketplace policies** (search summary) [Workspace Marketplace policies](https://developers.google.com/workspace/marketplace/terms/policies); [Create a listing](https://developers.google.com/workspace/marketplace/create-listing):
  - The total price, or a clear way to calculate it, must be prominent and include all mandatory fees. Drip pricing is banned.
  - Pricing models: free, free trial, free with paid features, paid.
  - Developers can't pay to be featured.
  - Developers take payments directly; Google doesn't handle payments and charges no listing fee.
- **Workspace add-on anecdotes** [Anecdotal]:
  - BudgetSheet: about $1.6k MRR with 4% free-to-paid conversion (2022, dated). [DEV](https://dev.to/vlucas/how-i-built-a-google-sheets-extension-making-16k-mrr-1amn)
  - Sync2Sheets (Notion-to-Sheets): $9k MRR from 400+ paying customers (May 2024). [Starter Story](https://www.starterstory.com/stories/sync2sheets-give-notion-the-superpowers-of-google-sheets)
    - Later $8.4k MRR and about 40k installs, with the Marketplace "the most effective channel"; removing the free plan changed the MRR curve. [Indie Hustle](https://indiehustle.beehiiv.com/p/a-micro-saas-for-notion-making-8400-mrr)
  - YAMM (mail merge): about $70k per month; interview date not verified, likely old. [Indie Hackers](https://www.indiehackers.com/interview/generating-70-000-per-month-through-organic-growth-methods-3d1d726b51)
  - Sheetrev: €19 and €49 per workspace per month. [Marketplace listing](https://workspace.google.com/marketplace/app/sheetrev/824914331133)

### Inferences
- A Google Sheets add-on that pulls Shopify or subscription data would sit outside Shopify's billing rule and App Store saturation. It would, however, need its own authorization to Shopify data, and the legitimacy of that route wasn't verified (see Gaps in section 1).
- Chrome extensions make sense as a companion to a SaaS (e.g., a Shopify-admin or marketplace-research helper), not as a standalone paid product. More than 92% never reach 1k users.

### Gaps
- Current share of paid or monetized Chrome extensions and their typical revenue: not found. An older 2020 figure of about 9% of about 190k extensions circulates, but its source wasn't verified.
- Workspace Marketplace size and install distribution: not found.

---

## 5. Independent micro-SaaS outcome data, payment rails for solo founders, and sales-tax/VAT obligations

### Takeaway
The datasets agree that most small software products stay small:
- **MicroConf (2024):** 28% of independent SaaS companies make under $1k MRR, the largest group.
- **RevenueCat (2026):** 17.3% of new subscription apps reach $1k a month within 2 years, and 4.6% reach $10k.
- **ChartMogul (2025):** AI-native products under $50 a month keep only 23% of revenue annually (gross revenue retention, GRR), versus 70% for products over $250 a month.
- **Stripe Atlas (2025):** among startups that monetize, first payment takes about 34 days at the median.

Payment rails and taxes:
- Stripe direct is cheapest, but you handle tax yourself. Stripe Managed Payments adds 3.5%; Paddle charges 5% + 50¢.
- Lemon Squeezy takes no new sign-ups and shuts down 2027-03-31.
- Tax: 25 US states tax SaaS, and non-EU sellers owe EU VAT on consumer (B2C) digital services from the first euro.

### Cited Findings
- **MicroConf 2024 State of Indie SaaS** (data collected late 2023; n = 469): 28% "of independent SaaS companies are doing under $1,000 in MRR. That's the single largest group in the entire survey." [Independent community survey] [MicroConf](https://microconf.com/founders/0-10k-arr)
  - The 2021 survey found more than 50% of respondents under $10K MRR. (search summary) [MicroConf 2021](https://microconf.com/latest/2021-state-of-independent-saas-survey)
- **Stripe Atlas, year in review** (2025-12-18) [Vendor dataset] [Stripe](https://stripe.com/blog/stripe-atlas-startups-in-2025-year-in-review):
  - 20% of startups land their first paying customer within 30 days of incorporation, up from 8% in 2020.
  - Median time to first payment fell from 38 to 34 days. A search summary says this median covers startups that monetize within 3 months.
  - Median first-6-month revenue rose 39% year on year (10th percentile +18%, 90th percentile +52%).
  - 56% more startups hit $100k in their first 6 months, taking 108 days versus 121.
  - 42% of founders built AI startups in 2025, up from 15% in January 2023.
  - The median startup sold into 2 countries in its first 6 months.
  - A secondary claim that solo-founder median 6-month revenue fell 23% was not verified. (search summary) [macmdviewer](https://macmdviewer.com/blog/solo-founder-ai-stack-statistics-2026)
- **RevenueCat State of Subscription Apps 2026** (2025 data; 115,000+ apps; $16B+ revenue) [Vendor dataset] [RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/):
  - Within 2 years of launch, 17.3% of apps reach $1K a month and 4.6% reach $10K.
  - Median time to the first $1K a month is 58 days (Business category slowest at 113 days). Median time to $10K is 109 days.
  - Median monthly revenue one year after launch is about $72. The top quartile earns more than $429 and the top 10% more than $2,574.
  - AI apps earn 41% more revenue per payer but churn 30% faster.
  - 12-month retention:
    - Monthly plans: 8% median overall (AI 6.1% vs non-AI 9.5%).
    - Annual plans: 28% (AI 21.1% vs non-AI 30.7%).
  - Productivity apps have the lowest yearly first-year retention at 23% and a 4.7% median refund rate.
  - Refunds: AI apps 4.2% versus 3.5% for non-AI.
  - Trial-to-paid conversion is about 32.5%.
  - The report's weekly-plan figures conflict internally.
- **ChartMogul, "The AI churn wave"** (2025-12-10; 3,500 companies with ≥$250k ARR, including about 200 AI-native; "directional") [Vendor dataset] [ChartMogul](https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/):
  - AI-native median GRR 40% and NRR 48%.
  - Median NRR: B2B SaaS 82%, B2C SaaS 49%.
  - AI-native by monthly price: over $250, 70% GRR / 85% NRR; $50–249, 45% / 61%; under $50, 23% / 32%.
  - AI-native GRR improved from 27% (January) to 40% (September 2025).

**Payment rails**
- **Paddle:** "5% + 50¢" per transaction as merchant of record, with no monthly fees. Sales tax and VAT filing and chargebacks are included. Products under $10 get bespoke pricing. [Primary] [Paddle pricing](https://www.paddle.com/pricing)
- **Stripe Managed Payments:** the processing fee plus 3.5% "calculated on the full amount, including indirect taxes" [Primary] [Stripe support](https://support.stripe.com/questions/managed-payments-pricing):
  - Includes tax calculation, filing and remittance in supported countries (the FAQ says "75+"), Radar fraud prevention and dispute handling.
  - Stripe Billing adds 0.7% for subscriptions, and each dispute costs $15.
  - Stripe's pricing pages say "more than 80 countries", which conflicts with the FAQ. (search summary) [Stripe MP pricing](https://stripe.com/managed-payments/pricing)
- **Lemon Squeezy:** "no longer accepting new sign-ups and will shut down on March 31, 2027" (site banner). A 2026-01-28 post points users to Stripe Managed Payments, then supporting merchants in "35+ countries". [Primary] [Lemon Squeezy](https://www.lemonsqueezy.com/blog/2026-update)
  - Secondary claims (search summary) [Chargeflow](https://www.chargeflow.io/comparisons/lemon-squeezy-vs-stripe); [Checkout Page](https://checkoutpage.com/blog/lemon-squeezy-shutting-down):
    - The migration tool opened 2026-12-02.
    - Migrating merchants get a 1.5% fee through 2027-12-01.
    - Managed Payments lacks file delivery, license keys and affiliates.
- **Per-channel fees for comparison:**
  - ExtensionPay: 5% plus Stripe. [Vendor] [ExtensionPay](https://extensionpay.com/)
  - MCP Marketplace and MCPize: 15%. [Vendor/Anecdotal] [MCP Marketplace](https://mcp-marketplace.io/blog/state-of-mcp-monetization-2026)
  - Shopify App Store: 0%, then 15%, plus 2.9% processing. [Primary] [shopify.dev](https://shopify.dev/docs/apps/launch/distribution/revenue-share)
  - Stripe cards: about 2.9% + $0.30 per a developer's comparison. Stripe's own pricing page wasn't fetched. [Anecdotal] [DEV](https://dev.to/sai_93caeceb4f6a4d9969910/listing-on-mcpize-the-official-mcp-registry-while-routing-payments-outside-the-marketplace-how-2al8)

**Tax obligations (high level)**
- **US:** "Today, 25 states tax SaaS services," and seven more tax SaaS if customers must download the software (guide updated 2025-11-24). [Vendor guide] [Stripe](https://stripe.com/guides/introduction-to-saas-taxability-in-the-us)
- **EU:** the non-Union One Stop Shop (OSS) can be used by suppliers "not established, and have no fixed establishment, in the EU" for consumer services. [Primary, Irish Revenue] [Revenue.ie](https://www.revenue.ie/en/vat/vat-ecommerce/non-union-scheme/index.aspx)
  - Non-EU suppliers have no threshold: VAT is due from the first euro of B2C sales. The €10,000 threshold applies only to EU-established suppliers.
  - Sources conflict on whether a local EU registration is needed first. (search summary) [VATit](https://vatit.com/blog/oss-for-digital-services-10-things-eu-and-non-eu-suppliers-need-to-check/); [Sovos](https://sovos.com/en-gb/blog/vat/what-non-eu-countries-need-to-know-about-ioss-oss)
- **MoRs:** Paddle and Stripe Managed Payments collect and remit these taxes. [Paddle](https://www.paddle.com/pricing); [Stripe](https://support.stripe.com/questions/managed-payments-pricing)

### Inferences
- **Use a merchant of record at first.** For a US-incorporated owner selling to global SMBs, paying a MoR 3.5–5% on top of processing is cheaper than registering for tax in the EU, UK and US states early. New products should not start on Lemon Squeezy.
- **Price B2B tools above $50 a month.** ChartMogul's price bands suggest B2B operations tools priced over $50 (ideally $250+) a month keep far more revenue than consumer AI tools under $50. This argues against consumer AI-wrapper ideas (resume feedback, generic notes) and for DTC-operations or compliance tools sold to businesses.
- **Plan for small numbers early.** Realistic early outcomes for a new product are tens to a few hundred dollars a month after year 1 (RevenueCat median about $72 a month; Barn2's youngest Shopify-app quintile about $191 a month). Plans should assume about 1 in 5 products reaches $1k MRR.

### Gaps
- Baremetrics, Indie Hackers aggregate data, and Paddle's or Lemon Squeezy's own outcome reports: not found this pass. The Freemius "State of Micro-SaaS 2025" page returned empty.
- B2B (non-mobile) data on the share of micro-SaaS reaching $1k or $10k MRR: not found. The best proxies are RevenueCat (mobile) and MicroConf (survey).
- US economic-nexus thresholds for SaaS by state: not verified this pass.
- Korea VAT obligations for foreign sellers of digital services to Korean consumers: not verified.

---

## 6. Niche demand adjacent to Shopify/DTC: competitors, pricing and review counts

### Takeaway
- **Orders to Google Sheets:** crowded, with at least 10 apps priced $4–$149.95 a month, and covered natively by Shopify Flow.
- **Korean courier integration for Shopify:** almost no addressable market. There are about 773 Shopify stores in Korea versus about 116k on Cafe24, and the one Korea-specific Shopify checkout app has 1 review after 2+ years.
- **Subscription analytics:** Lifetimely (675 reviews) and the subscription apps' own dashboards cover it.
- **Product descriptions:** free natively.

The strongest underserved signal found is regulatory. Mandatory US CPSC eFiling of certificates, including Children's Product Certificates, began 2026-07-08. Today it is serviced by enterprise testing and compliance firms, with no small-business software found.

### Cited Findings

**Orders/reports to Google Sheets (Shopify App Store listings)**
- **EZ Exporter** (Highview Apps): 5.0 rating, 100 reviews. $29.95, $49.95 or $149.95 a month; launched 2016-12-07; no BFS badge. [Listing](https://apps.shopify.com/ez-exporter) Its Google Sheets integration requires the $49.95 plan. (search summary)
- **Exportsy:** 4.9 rating, 32 reviews, BFS badge. Free up to 60 orders a month; $19.99, $29.99 or $39.99 a month; launched 2024-04-02. [Listing](https://apps.shopify.com/exportsi-google-sheets-orders)
- **Sheets Feed** (Maholaat): 5.0 rating, 1 review. Free, $4, $9 or $19 a month; launched 2025-08-05. [Listing](https://apps.shopify.com/sheets-feed)
- **Others offering scheduled or real-time Sheets export** (search summary): OSync (free up to 50 orders), eCommix ($9.99–$49.99), Exportly ($4.99), Upatra (live sync on its $24.99 top tier), Konnectic, DataChamp and Easy Reports. [OSync](https://apps.shopify.com/osync-export-orders-to-sheets); [eCommix](https://apps.shopify.com/ecommix-google-sheets-sync); [Exportly](https://apps.shopify.com/exportly-google-sheets-sync); [Upatra](https://apps.shopify.com/aiz-exporter); [Konnectic](https://apps.shopify.com/order-export-10); [Easy Reports](https://apps.shopify.com/easy-reports)
- Native and no-code substitutes: Shopify Flow "Add row to spreadsheet" [Help Center](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/add-row-to-spreadsheet), plus Zapier and Workato templates. [Zapier](https://zapier.com/apps/google-sheets/integrations/shopify/255606802/create-google-sheets-rows-for-new-shopify-orders); [Workato](https://www.workato.com/workflows/803845-sync-shopify-orders-to-google-sheets)

**Korean couriers and the Korean market**
- An App Store search found no Shopify app naming CJ Logistics, Hanjin, Lotte or Korea Post. Multi-carrier trackers such as Ordertracker ("3,500+ carriers") might cover them, but this is unconfirmed. (search summary) [Ordertracker](https://apps.shopify.com/ordertracker)
- **Kpostcode Korea Address Lookup** (Seoul Commerce): 3.0 rating, 1 review. $10 a month; launched 2024-08-13. Plus-only because of checkout-extension limits; no courier or customs-ID features. [Listing](https://apps.shopify.com/korean-address-lookup)
- **Market size** (all search summaries; different bases):
  - About 773 active Shopify stores in South Korea (October 2025). [EcomScout](https://ecomscout.com/reports/country/kr)
  - 116,089 live Cafe24 stores in Korea (May 2026). [StoreLeads](https://storeleads.app/reports/cafe24)
  - Cafe24 at 115.39K stores, 74.87% of Korean stores. [AfterShip](https://www.aftership.com/ecommerce/statistics/regions/kr)
  - Share of detected sites: Cafe24 58.2%, Imweb 10.9%, Godomall 8.8%. [wmtips](https://www.wmtips.com/technologies/e-commerce/country/kr/)

**Subscription analytics**
- **Lifetimely:** 4.9 rating, 675 reviews. Free, $49, $149 or $299 a month (+$75 a month for Amazon data). Includes a subscription dashboard (MRR, active subscribers, ARPU, churn, save rate, cohort retention) and works with Recharge. [Listing](https://apps.shopify.com/lifetimely-lifetime-value-and-profit-analytics)
- Recharge advertises real-time MRR and churn charts, and Joy, Bony and SMART Subscriptions advertise MRR, churn and LTV analytics. (search summary) [Recharge](https://apps.shopify.com/recharge-subscription); [Joy](https://apps.shopify.com/joy-subscription); [Bony](https://apps.shopify.com/bony-subscriptions-app)
- The Analytics category's median paid price is $37.66 a month. [LetsMetrix](https://letsmetrix.com/reports/shopify-app-market)

**Compliance certificates and labels (US, children's and baby products)**
- **CPSC eFiling timeline:** importers of most regulated consumer products must eFile certificates of compliance with CBP (US Customs and Border Protection) through a Partner Government Agency message set. (search summary) [CPSC Certificates guidance](https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Certificates); [Federal Register final rule, 2025-01-08](https://govinfo.gov/content/pkg/FR-2025-01-08/pdf/2024-30826.pdf)
  - Domestic and imported products: from **2026-07-08**.
  - Foreign-Trade-Zone entries: from **2027-01-08**.
- **What filing involves:**
  - Seven data elements go through CBP's ACE system. (search summary) [Foley, May 2026](https://www.foley.com/insights/publications/2026/05/cpsc-efiling-begins-july-2026importers-of-consumer-products-are-you-ready/)
  - Pre-registering products in the CPSC Product Registry is "optional but strongly encouraged".
  - Shipments may be delayed if the data is missing.
  - Affected children's products include cribs, bassinets, strollers, car seats, carriers, highchairs, children's clothing and sleepwear, and toys.
  - (search summary) [FedEx alert](https://www.fedex.com/content/dam/fedex/us-united-states/International/CPSC_to_implement_mandatory_electronic_filing_requirements_in_ACE_on_July_8_2026.pdf)
- **CPSC guidance on drafting:** a CPC "may [be drafted] using a word processing software"; creating one has no cost; the Small Business Ombudsman helps for free. The importer or manufacturer stays legally responsible even when a third party drafts the certificate. (search summary) [CPSC CPC FAQ](https://www.cpsc.gov/FAQ/CPC)
- **Existing paid eFiling services:** QIMA, UL Solutions and Eurofins; Zonos publishes eFiling documentation. No dedicated small-business CPC/eFiling software was found. (search summary) [QIMA](https://www.qima.com/cpsc-efiling-services); [UL](https://www.ul.com/services/efiling-and-advisory-services-consumer-products); [Zonos](https://zonos.com/docs/guides/cpsc-efiling)

**Product descriptions, titles and keywords**
- Shopify Magic generates descriptions natively; see section 1. [Help Center](https://help.shopify.com/en/manual/products/details/product-descriptions/shopify-magic)
- Count of competing AI description and SEO-title apps: not found (App Store search pages failed to load).

### Inferences
- **Orders to Sheets:** demand is real but served. The only open angles are narrow verticals the owner has personally hit, such as weekly exports of subscription contracts for co-packers or 3PLs (the owner's own Playwright job suggests this gap). Even that needs validation against Flow and the existing apps.
- **Korean couriers:** a Shopify-based integration targets about 770 stores. If Korean commerce is the goal, the platform is Cafe24 (about 116k stores), whose developer terms were not researched. Otherwise, drop it.
- **CPSC eFiling:** this is a dated, mandatory, recurring obligation that falls on small importers, including the owner's own category. Today it is served by enterprise labs and brokers. That fits "AI builds the software, human owns compliance responsibility and validation" well. Willingness to pay is unproven because CPSC stresses that certificates can be drafted free in a word processor.

### Gaps
- Exact App Store result counts for each keyword (search pages returned "trouble loading your results").
- Number of small CPSC eFilers and their willingness to pay: not found.
- Cafe24 App Store revenue share and developer terms: not found (search budget exhausted).
- Whether native Shopify Subscriptions lacks export or analytics features that merchants want: not verified.
- Demand data for resume-feedback, vertical meeting-notes and quote/contract tools: not researched in depth this pass; only the general churn data in section 5 applies.

---

## 7. Which first-pass software ideas to validate, re-rank, replace or add

### Takeaway
Re-ranked, the best-supported software bets are:
- **(a)** A compliance-data tool for small US baby and kids brands, driven by CPSC eFiling from 2026-07-08.
- **(b)** A narrowly vertical Shopify or Google Sheets reporting tool (subscription or fulfillment exports) priced over $50 a month, only if the owner's own pain is confirmed by peers.
- **(c)** Using ChatGPT, Claude and Chrome surfaces as free acquisition front ends for (a) or (b), not as revenue lines.

Drop or demote:
- Generic Shopify utilities (orders-to-Sheets, description or title generators): Shopify-native features cover them and clones are rising.
- A Korean courier Shopify app: tiny market.
- A paid Korean-data MCP server: free substitutes and no payment rails.
- Selling Claude skill packs: no paid channel, easily copied.
- Consumer AI wrappers: under 23% GRR below $50 a month.

### Cited Findings (benchmarks used in the table)
- Shopify: 0% revenue share on the first US$1M of lifetime revenue, then 15%, plus 2.9% processing. [shopify.dev](https://shopify.dev/docs/apps/launch/distribution/revenue-share)
- 18.3% of live Shopify apps reach 10 reviews, and store-wide survival is 77.1%. [LetsMetrix](https://letsmetrix.com/reports/shopify-app-market)
- Youngest-quintile Shopify app median is about $191 a month. [Barn2](https://barn2.com/blog/shopify-app-store-saturation/)
- Median time to first payment is 34 days. [Stripe Atlas](https://stripe.com/blog/stripe-atlas-startups-in-2025-year-in-review)
- Subscription apps: 17.3% reach $1K a month, with a median of 58 days to $1K (113 days in the Business category). [RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)
- AI-native GRR: 23% under $50 a month versus 70% over $250 a month. [ChartMogul](https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/)
- ChatGPT plugins can sell physical goods only. [OpenAI](https://developers.openai.com/apps-sdk/app-submission-guidelines)
- Claude directory submission is free and has no paid plugin path. [Claude docs](https://claude.com/docs/directory/publish.md)

### Inferences
- **Time to first revenue in the table is an inference**, anchored to Stripe Atlas (about 34 days median to first payment among startups that monetize early) and RevenueCat (58–113 days median to $1K a month among apps that ever reach it). It is not an observed figure for these ideas.
- **The owner's edge is domain plus distribution, not code.** Claude Code makes building cheap, so the binding constraints are the human tasks the table lists: first customers from a peer network, legal review, support and accounts. Ideas where the owner is the first user score higher: CPSC eFiling, subscription exports, agentic-commerce catalogue readiness.

### Gaps
- Willingness to pay for the CPSC tool, the subscription-export tool and the catalogue-readiness audit: not found; validate with 10–20 peer-brand interviews.
- Off-store Shopify data-access rules for a Sheets add-on or SaaS: not verified.
- Cafe24 developer economics: not found.

### Candidate idea table

| # | Idea (verdict) | What the AI agent does | What the human does | Price or revenue benchmark (source) | Demand evidence | Competition / saturation | Main risk | Est. time to first revenue (inference) |
|---|---|---|---|---|---|---|---|---|
| 1 | **ADD (replaces "ingredient/label generator"): CPSC certificate (CPC/GCC) + eFiling data-prep tool for small US baby/kids DTC brands** | Builds a web app to generate certificates, map regulations to products, manage Product Registry and ACE data elements, export for customs brokers, and track lab reports; drafts help docs | Confirms the rules with a CPSC/customs expert; disclaimers and liability insurance; runs the first pilots on own brand and peers; broker and lab partnerships | Price not found. Paid enterprise services exist ([QIMA](https://www.qima.com/cpsc-efiling-services), [UL](https://www.ul.com/services/efiling-and-advisory-services-consumer-products)); analytics apps median $37.66/mo ([LetsMetrix](https://letsmetrix.com/reports/shopify-app-market)) as a loose SaaS anchor | Mandatory eFiling from 2026-07-08 (FTZ 2027-01-08); shipments may be delayed without data ([CPSC](https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Certificates), [FedEx](https://www.fedex.com/content/dam/fedex/us-united-states/International/CPSC_to_implement_mandatory_electronic_filing_requirements_in_ACE_on_July_8_2026.pdf)) | No SMB-focused software found; enterprise labs and brokers; CPSC says drafting is free ([CPSC FAQ](https://www.cpsc.gov/FAQ/CPC)) | Legal liability for wrong certificates; brokers bundling it free; low willingness to pay | 1–3 months to first paid pilot via peer network |
| 2 | **VALIDATE/ADD: subscription-order export and analytics for merchants on native Shopify Subscriptions (vertical version of "orders to Sheets")** | Builds an embedded Shopify app or Sheets add-on: scheduled subscription-contract exports, churn and MRR views, co-packer/3PL feeds; aims for BFS-level performance | Validates the gap with peers; Partner account ($19); support SLAs via a Philippines VA; drives first 50 installs and 5 reviews for BFS | Lifetimely $49–$299/mo with 675 reviews ([listing](https://apps.shopify.com/lifetimely-lifetime-value-and-profit-analytics)); Exportsy $19.99–$39.99 ([listing](https://apps.shopify.com/exportsi-google-sheets-orders)) | Owner's own weekly export job (internal); no external evidence found | Medium-high: Lifetimely, Recharge, Joy and Bony dashboards; Flow natively | Shopify ships native analytics; niche too small | 1–3 months to first paid install |
| 3 | **DEMOTE: generic Shopify "orders to Google Sheets" app (first pass)** | Builds sync, BFS performance and listing | Partner registration, billing setup, support | $4–$149.95/mo ([Sheets Feed](https://apps.shopify.com/sheets-feed), [EZ Exporter](https://apps.shopify.com/ez-exporter)) | Many apps and forum threads | ≥10 apps plus native Flow plus Zapier/Workato ([Flow](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/add-row-to-spreadsheet)) | Commoditized; clones; native features | 1–3 months, low ceiling |
| 4 | **REPLACE: Korean courier/shipping integration for Shopify** | (If pursued) Wraps a Korean tracking API ([Delivery Tracker](https://tracker.delivery/)) | Would need a Korean-market go-to-market or Cafe24 partnership | Only Korea-specific Shopify app found: $10/mo, 1 review in 2+ years ([Kpostcode](https://apps.shopify.com/korean-address-lookup)) | About 773 Shopify stores in Korea ([EcomScout](https://ecomscout.com/reports/country/kr), search summary) | Cafe24 dominates (116,089 stores; [StoreLeads](https://storeleads.app/reports/cafe24), search summary) | Tiny market on Shopify | Not estimable / long |
| 5 | **DEMOTE: product-title/keyword analyzer** | Builds an SEO/title scorer | Marketing, support | Not found | Not found | Shopify Magic free natively ([Help Center](https://help.shopify.com/en/manual/products/details/product-descriptions/shopify-magic)); count of AI SEO apps not found | Native feature plus general LLMs | 2–4 months, low retention |
| 6 | **PIVOT: product-detail-page generation SaaS → claims-compliance checker for baby/kids product copy** | Builds a checker flagging risky safety, health and "non-toxic" claims against a maintained rule set; batch-scans a store's product pages | Owns the rule set with a regulatory or legal advisor; sells to peer brands | Not found | Not found (hypothesis) | Description generation is free natively; compliance checking appears less served (not verified) | Legal-advice exposure; unproven demand | 2–4 months (inference) |
| 7 | **KEEP (as channel): Google Sheets add-on for DTC reporting** | Builds an Apps Script or Workspace add-on, plus Stripe or MoR billing and licence checks | Google verification and OAuth review; pricing page; support | Anecdotes: $1.6k MRR, 4% conversion ([BudgetSheet, 2022](https://dev.to/vlucas/how-i-built-a-google-sheets-extension-making-16k-mrr-1amn)); $9k MRR ([Sync2Sheets, 2024](https://www.starterstory.com/stories/sync2sheets-give-notion-the-superpowers-of-google-sheets)) | Marketplace cited as best channel (anecdotal) | Unknown (Marketplace size not found) | Shopify data-access route unverified; Google OAuth verification friction | 2–4 months |
| 8 | **CONDITIONAL: Chrome extension (only as a companion to 1, 2 or 7)** | Builds a Manifest V3 extension plus ExtensionPay/Stripe paywall, with disclosures per the 2026 policy | Developer account, privacy disclosures, support | Median 11 users; 7.8% reach 1K+ ([profitable.app](https://profitable.app/chrome/stats)); ExtensionPay 5% fee ([ExtensionPay](https://extensionpay.com/)) | Not found for a specific niche | 290k–384k extensions | Policy takedowns; no discovery | 2–6 months standalone (low odds) |
| 9 | **DROP: consumer resume/cover-letter feedback app** (any B2B screening pivot is unvalidated) | Builds a screening workflow | Employer sales, legal review of hiring rules | AI-native under $50/mo: 23% GRR ([ChartMogul](https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/)) | Not found | Saturated consumer AI (count not found) | Churn; hiring-law exposure | Fast first sale, poor retention |
| 10 | **DROP: vertical meeting-notes tool** | Builds a recorder and summarizer | Sales, privacy compliance | Same AI-native churn bands ([ChartMogul](https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/)) | Not researched | Heavily saturated (not quantified) | Commoditization | Not estimated |
| 11 | **RE-RANK as productized service: contractor-agreement and quote generator for US SMBs hiring Philippines contractors** | Generates drafts from the existing agreement skill; intake forms | Lawyer review; accountability to clients; pricing | Not found | Not found | Not quantified | Unauthorized-practice-of-law and liability | 1–2 months (service sale) |
| 12 | **DROP as a paid product: MCP server with Korean data (couriers, public data)** | Builds and hosts the MCP server | Account keys, terms of use | x402 real volume small (about $10–24M scale; [CoinDesk](https://www.coindesk.com/tech/2026/07/15/visa-mastercard-and-ripple-join-the-standard-letting-ai-agents-pay-in-stablecoins)); MCPize creator had 0 subscribers ([DEV](https://dev.to/sai_93caeceb4f6a4d9969910/i-monetized-my-mcp-server-on-mcpize-tier-structure-stripe-connect-real-numbers-4jhf)) | Not found | At least 5 free open-source data.go.kr MCP servers ([fieldcure](https://github.com/fieldcure/fieldcure-mcp-publicdata) and others) | No buyers; directories don't support payments | Not estimable |
| 13 | **KEEP WITH CONDITIONS: any Shopify app sold globally** | Builds, maintains token and script-tag migrations, meets BFS performance | Picks a niche from owner's own pain; seeds 50 installs and 5 reviews; support | 0% revenue share to $1M, then 15% ([shopify.dev](https://shopify.dev/docs/apps/launch/distribution/revenue-share)); youngest-quintile median about $191/mo ([Barn2](https://barn2.com/blog/shopify-app-store-saturation/)) | Installs +~20% YoY ([Shopify](https://www.shopify.com/news/billion-dollar-ecosystem)) | 30,485 live apps; 5,681 new in Q3 2026 ([LetsMetrix](https://letsmetrix.com/reports/shopify-app-market)) | Discovery; deadlines (2027-01-01, 2027-03-01); clones | 1–3 months to first paid install |
| 14 | **UNVALIDATED: open source + paid hosting** | Builds OSS plus a hosted tier | Community management, hosting SLAs | Not found | Not found | Not found | Free self-hosting cannibalizes the paid tier | Not estimated |
| 15 | **DEMOTE: mobile utility app** | Builds the app plus a paywall | App Store accounts, review compliance | 17.3% of apps reach $1K/mo; median about $72/mo after 1 year ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)) | Generic | Very high | Discovery; AI apps churn 30% faster | Median 58 days to $1K for the minority that get there |
| 16 | **DROP as product, KEEP as lead-gen: Claude skill/plugin packs** | Packages skills as plugin bundles; submits to the directory | Paid Claude plan to submit; public repository; uses it as a funnel to services | No paid path; directory listing is free ([Claude docs](https://claude.com/docs/directory/publish.md)) | Directory usage analytics available | Top 50 connectors are all partner or Anthropic ([census](https://www.nicolassitter.com/research/mcp-apps-census-2026)) | Zero direct revenue; easy to copy | N/A (indirect) |
| 17 | **ADD: agentic-commerce catalogue readiness audit for Shopify brands (app or productized service built on the owner's existing SEO/GEO audit skill)** | Crawls product data and policies; scores attribute completeness for Shopify Catalog and AI channels; drafts fixes | Sells to peer DTC brands; final quality review; case studies | Not found | Shopify Catalog syndicates to ChatGPT, Perplexity and Copilot ([Shopify, 2025-12-10](https://www.shopify.com/news/winter-26-edition-agentic-storefronts)) | Not quantified | Shopify automates attribute inference itself ("Catalog also infers categories, extracts attributes") | 1–2 months as a service |
| 18 | **ADD (channel, not revenue): ChatGPT plugin and Claude connector as free front ends for #1, #2 or #17** | Builds an MCP server, plugin bundle and OAuth | Verified-organization status; privacy policy; demo account | ChatGPT: no digital sales in-plugin ([OpenAI](https://developers.openai.com/apps-sdk/app-submission-guidelines)); Claude: "Sign in with Claude" for Verified connectors ([Claude docs](https://claude.com/docs/directory/publish.md)) | About 2,000–2,600 ChatGPT listings (August 2026); 1,375 Claude connectors ([census](https://www.nicolassitter.com/research/mcp-apps-census-2026)) | Fast-growing directories with no public usage data | Policy changes; low discovery | N/A (supports other products) |

# AGENTS.md

Context for any AI agent working on Evan Parshall's personal website (epparshall.github.io).
Read this before changing anything. `README.md` covers commands and folder layout; this file
covers how Evan writes, what he wants the site to feel like, and what has already been decided.

## Keep this file current

**Update this file as you learn things, without waiting to be asked.** When Evan corrects
you, states a preference, approves or rejects a design, or when you make a decision a future
agent would otherwise have to rediscover, add it here in the same change. Fix or delete
anything here that has become wrong. Tell Evan in one line what you added. `CLAUDE.md` just
points here, so there is one file to maintain.

## How Evan works

- **He reviews on the dev server before anything goes live.** Run `npm run dev` (port 4321),
  make the changes, and let him look. Push only when he says so. He sometimes edits files
  himself between your changes; build on his edits instead of reverting them.
- **Do not commit unless he asks.** Leave changes in the working tree so he can read the diff
  in source control first.
- **Pushing means committing to `main` and pushing.** No pull requests. GitHub Actions
  deploys to GitHub Pages in about a minute; confirm the deploy and spot-check the live page.
- **He proofreads closely and catches grammar slips.** Reread every sentence you write or
  touch before showing it to him.
- **He wants the site to read as his, not as AI-generated or template-made.** He has called
  out "AI slop vibe coded" looks by name. See the design section.
- **Ask about the state of outside systems** (Search Console, Amazon, GitHub settings)
  rather than assuming from the repo. He has given Claude browser access to do those tasks
  for him when asked.

## Writing style

Match this when you write or edit anything in his voice. When you write copy for him, say
which sentences are yours so he can check them.

- **First person, plain, conversational.** Short declarative sentences. Short punchy
  fragments for emphasis: "Fair.", "Lesson learned.", "Worth it.", "Actually, yes."
- **Contractions are rare in his long-form writing.** In book reviews and travel stories he
  writes "do not", "it is", "I am" about 20 times for every contraction. Travel tips are
  looser. Follow whatever the surrounding piece does.
- **No em dashes in his prose.** He never uses them (the only ones in the repo are inside
  book titles). Use commas, periods, colons, or parentheses instead.
- **Specific over general.** Real numbers, names, dates, prices, and mechanisms. He names the
  people in his stories (friends, roommates, guides) and quotes what they said.
- **Self-deprecating humor and honest reactions**, including what went wrong (food poisoning,
  a $50 bag surcharge, a bad hike in the rain).
- **He likes to explain the "why" behind things**, often through politics, incentives,
  institutions, or economics, and ties ideas back to books he has read (Why Nations Fail
  comes up a lot). Engineering analogies are common (control theory, RAM vs SSD, compilers).
- **Fair to his sources.** Book reviews include honest criticism ("The book is not perfect")
  and flag claims that overreach the science.
- **Pieces end with a takeaway or a recommendation**, sometimes a direct one: "Read this book."

### Shapes by content type

- **Book reviews** (`src/content/books/`): how he came across the book, the core ideas with
  concrete examples and numbers, how it changed what he does, fair criticisms, a
  recommendation. Frontmatter: `title`, `author`, and `image`.
- **Travel stories** (`src/content/travel/`): mostly chronological narrative, with cultural,
  political, and economic observations woven in, then practical advice near the end.
  `date` is the month of the trip, not the date it was written.
  The Germany card opens with “Checking out a PhD program in Munich” and names Berlin,
  Frankfurt, Stuttgart, and Dachau. The night trains are in the story.
  Travel cards use one or two short, connected sentences built around a moment or reason
  for the trip. Evan prefers openings that lead with an activity, a detail, or a short
  fragment. Include the trip length when it matters. The Guatemala card names Antigua’s
  cobblestone streets, a stormy volcano hike, and paddleboarding on Lake Atitlán. The
  India card includes Rajasthan, Rishikesh, Agra, and Delhi
  and names Evan’s friends Junaid and Colin.
  The Switzerland card starts with trains timed to the minute and lists the trip highlights.
  The Portugal card calls it Evan’s first solo trip and mentions Lisbon, Sintra, and Belém.
  The Spain card joins helping Evan’s sister move from Madrid to Barcelona and climbing
  the Sagrada Família towers with a simple “and.”
  The Colombia card opens with “A semester in Medellín” and uses “Colombian slang.”
- **Travel tips** (`src/content/travelResources/`): a fixed template. Short intro, then
  `### Why I like it` (bolded-lead bullets), `### Small tradeoffs`, `### Practical takeaway`,
  and a product link at the end, for example `[View on Amazon](https://www.amazon.com/dp/ASIN)`.
  Keep writing the sections as `###`. A markdown plugin renders them as h2 so the heading
  outline stays in order.
  Evan carries the Anker Nano A1653 power bank every day when he travels and describes it
  as an extra life for his phone. See `anker-nano-power-bank.md`.
  Evan recommends a month of ChatGPT Plus for travel, especially when he does not speak
  the language. The ChatGPT Plus tip is pinned first on the Travel Tips page.
  Evan uses Locally AI with Qwen3.5-4B as an offline travel backup for now. The
  Locally AI tip follows ChatGPT Plus on the Travel Tips page.
  Evan recommends setting a credit card with no foreign transaction fees as the Apple Pay
  default before traveling. On a bus in Kyrgyzstan, Apple Pay worked when his physical card did not.
  Booking.com is Evan's go-to when he arrives in a new city without a place to stay.
  He sometimes asks for a cash walk-in rate and books ahead when time or rooms are scarce.
  Skyscanner stays a standalone travel tip. Expedia and Trip.com share a separate tip.
  Evan saved about $400 booking an Expedia fare he found through Skyscanner. Friends
  recommended Trip.com to him, and he has not used it himself.
  The daily face sunscreen and clip-on sunscreen recommendations share one Travel
  Sunscreen tip. Both original URLs redirect to the combined page.
  The Fidelity Visa and Cash Management debit card share one Fidelity Cards for Travel
  tip. The Visa is for purchases and the debit card is for ATM cash. Both old URLs redirect.
  Evan recommends both Jetpac and MobiMatter for travel eSIMs. Jetpac worked great for
  him in Europe. MobiMatter worked well and cost much less on his last trip. Compare
  plans by route. Evan recommends switching off data roaming and the primary line,
  then switching on data roaming for the travel eSIM. The old Jetpac URL redirects.
  The Travel Tips index groups cards by topic and orders each group by usefulness.
  Travel Apps and Tools comes first, with ChatGPT Plus followed by Locally AI. Booking.com
  belongs in that group. The power bank leads Packing. Add new tips to the relevant group
  in `src/pages/travel/resources.astro`.
  The Travel Tips index has jump links to each topic. Tip pages have a back link above
  the title and use the frontmatter description for cards and metadata.
- **Blog posts** (`src/content/blog/`): long-form essays with `##` sections. Long posts get an
  automatic "On this page" contents box unless they already have a `## Contents` section.
  Keep the original `pubDate` and set `updatedDate` when a post changes substantively.
  The post header shows both dates when present, and BlogPosting uses `dateModified`.
  Use sentence case for header metadata and keep each date inline with its label.
  On phones, the update moves to a second line below the publication date and reading time.
  When importing a draft, leave editorial notes out of the article. Use root-relative paths
  for links to other pages and fragment links for sections of the same post. The skincare
  post preserves its numbered references and links each in-text number to its reference.
  Its opening routine summary keeps the steps compact, with morning and night side by side
  on wide screens and stacked on phones.
  The morning smoothie blurb opens with “I add one serving of Great Value Pepitas.”
  The recipe gives the measurement (1/4 cup). The blurb names protein and iron and
  says that a study found pumpkin seed oil improved hair growth in men.

## Accuracy rules

- **Never invent personal experiences.** If Evan has not said he did or felt something, do
  not write it as his experience. Product details come from the product's own listing.
- **Keep his experience and product claims separate.** A salesperson told him the ASICS
  BlazeBlast was water resistant; it is not, and the claim had to be removed. Write what he
  has actually experienced, and attribute anything else.
- **Check facts before stating them,** especially numbers, dates, and anything that changes
  over time. He prefers being told "I could not verify this" to a confident guess.

## Hands off without asking

- **The Finance posts** (tag `Finance`: the five-part Personal Finance series and the credit
  cards post). Evan is revising them himself. Do not edit them unless he asks.
- **"The Fidelity Setup" says "nobody is paying me to write this."** If affiliate or referral
  links are ever added to finance content, that line must change too. Flag it to him.

## Design decisions already made

- **Fonts:** Inter for the interface and headings, Source Serif 4 for long-form reading
  (`.content`, the homepage intro). Both are self-hosted through `@fontsource-variable`, so
  there are no Google Fonts requests.
  Automatic blog contents lists use Source Serif 4 with a sentence-case Inter label.
- **Color theme:** the site follows the visitor's system appearance via
  `prefers-color-scheme`. Define both palettes in `src/layouts/BaseLayout.astro` and use
  the shared color variables in page styles. Dark mode uses warm charcoal surfaces,
  off-white text, and muted amber links. Evan dislikes green-tinted dark backgrounds.
- **Flat cards:** no lift or large shadow on hover, only a border-color change. Do not
  reintroduce `transform: translateY` hover effects; they are the "template" look he rejected.
- **Homepage:** a short intro in his voice, three hand-picked items ("Start here": Ballast,
  the book set by `FEATURED_BOOK`, and the trip set by `FEATURED_TRIP` in
  `src/pages/index.astro`), recent writing, and contact links. The intro uses two short
  paragraphs in Evan's wording. The first names Mechanical Engineering at Purdue, his work
  at SEP, and his interests. The second says what he writes about.
  The featured book blurb is one sentence about how the book changed his thinking.
  The featured trip uses the story's frontmatter description. The Peru summary opens
  with a gap between jobs and lists the stops from Lima to Machu Picchu.
  Avoid generic "Collections" card grids.
- **Accessibility:** the current nav item is marked, there is a skip link, and keyboard focus
  is visible. Keep all of that working.
- **Mobile:** check every layout change at phone width (375px) with no sideways page scroll.

## Content and SEO conventions

- **All books are grouped by topic** in `src/content/book-groups.json`. Add every new
  review to its topic and keep the established order within each category. The index
  uses compact, wrapping jump links with 44px tap targets on phones. Book covers scale
  down on narrow screens to give long titles more room. Books have no stars or numeric ranks.
  Quit Like a Millionaire leads Money & Investing. The Gene and Blind Spots belong in
  Health & Medicine. The science topic is called Math & Science.
- **Book page titles** read "<Book> by <Author>: Book Review" to match how people search.
  Book pages carry schema.org `Review` markup and blog posts carry `BlogPosting` markup,
  passed to `BaseLayout` through its `jsonLd` prop.
- **Every page needs a description.** Blog posts, travel stories, and travel tips set one in
  frontmatter; it is used for search results and link previews.
- **URLs end in a trailing slash** (`/books/breath/`), matching the sitemap and canonical
  links. Use that form anywhere a full page URL is written out, and in template links.
  GitHub Pages redirects the slashless form. A markdown plugin in `astro.config.mjs` adds the
  slash to links inside posts. RSS guids stay slashless on purpose, so feed readers do not
  show old posts as new.
- **Table columns are left-aligned** except in Finance posts, where columns 2, 4, and 5 are
  right-aligned for dollar amounts.
- **Google Search Console and Bing Webmaster Tools are set up** with the sitemap at
  `/sitemap-index.xml` (and `/sitemap-0.xml`). `public/robots.txt` points crawlers at it.
- **`/publications` redirects to `/work`** (`astro.config.mjs`). The tab was renamed because
  it holds an app as well as papers.
- **Keep the Ballast Work card brief.** Include why Evan built it, how it guides breathing on
  Apple Watch and iPhone, and links to the demo and the App Store.
- **Underline inline links in Work card summaries.** Use the stronger accent color so they
  stand out from the summary text.
- **Work includes published patent applications.** Add them to `src/content/publications/`
  with the publication date, applicant, and a link labeled with the publication number.
  Evan was the lead inventor on the rotating machinery application (Purdue, `US20250277719A1`)
  and a co-inventor on the adaptive lane centering application (ZF, `US20260264676A1`).

## Monetization

- **Amazon Associates tag `evanparshall-20`** lives only in `src/config/affiliate.mjs`. A
  markdown plugin in `astro.config.mjs` adds it to every amazon.com link, strips tracking
  parameters, marks the link `rel="sponsored"`, and the footer shows the required disclosure.
  Write plain Amazon links in content; never hardcode the tag. After changing the tag locally,
  delete `.astro/data-store.json` before building, since Astro caches rendered markdown.
- **Referral links must say he benefits.** The Jetpac link in the travel eSIM tip
  discloses the small credit Evan gets when someone uses the offer.

## Images

- **Resize new photos to about 1600px on the long edge and strip all metadata before
  committing.** Phone photos are 3 to 8 MB and carry GPS coordinates; 28 photos once went live
  with exact locations. With Pillow:

  ```python
  from PIL import Image, ImageOps
  img = ImageOps.exif_transpose(Image.open(path)).convert('RGB')  # apply rotation first
  img.thumbnail((1600, 1600))
  img.save(path, 'JPEG', quality=82, optimize=True, progressive=True)  # no EXIF is written
  ```
- **Smaller copies are automatic.** Photos in `public/images/travel` and `public/images/books`
  get WebP copies at build time (`src/lib/images.mjs`), and pages pick the right size. Keep
  writing plain `<img src="/images/travel/name.jpg" alt="..." />` in stories. In templates,
  spread `imageAttributes()` onto the `<img>`.

## The share card

`public/og-image.jpg` (1200x630) is the link preview for pages without their own image. Evan
chose the Acatenango sunrise photo, with his name in Inter and "Writing on technology, books,
travel, and wellbeing" in Source Serif 4. He wants the camel version kept as an alternate in
`design/og-image-camel.jpg`, outside `public/` so it is not deployed. To switch, copy it over
`public/og-image.jpg` and update the `og:image:alt` text in `src/layouts/BaseLayout.astro`.

## The README card

The ASCII portrait card at the top of `README.md` is generated by `readme/build_card.py` from
`readme/portrait.jpg` (background removed with `readme/portrait_mask.png`, made by
`readme/mask.swift`). The same card is Evan's GitHub profile README, in the separate repo
`epparshall/epparshall` with its own copy of the script. The script writes SVGs named by a
content hash and repoints the README at them, because GitHub's image cache ignores query
strings and kept showing old versions. Regenerate with the script; do not hand-edit the SVGs.

# SSS Movies website: plan (2 Dec 2026)

Status: research and plan only. No code yet. Logo work is in LOGO-PROMPTS.md.

## 1. What the chat tells us

| Item | Status |
|---|---|
| Name | "SSS Movies" (group title). The Twitter account shows "ssS movies". Confirm spelling and what SSS stands for |
| Email | sssmovies.in@gmail.com |
| People | Srinivasa Krishnappa (first typed "kristappa", sent as "Krishnappa" twice later), Sudhakar Reddy, Nadeem. No roles |
| Phones | Two contact cards: "Svc" and "Nadeem Tammudu". Nobody said which may be public |
| Logo | To be made with AI and added to the site |
| Social | Insta, Facebook and Twitter requested. Only an X screenshot (@ssSmovies4w) arrived. **Instagram: @sss_movies__** (from user); Facebook and YouTube links pending |
| Movie information | Harshith asked at 12:30. **Confirmed 2 Dec: no films yet, the company is just starting** |
| Services, about, address, hours | Template sent, all blank |
| Voice note (8 s) | Telugu. Auto-transcription was poor; the English pass mentions Instagram, Facebook, YouTube and Twitter on this email. **Listen yourself**: YouTube may be an extra request |
| Media | 27 photos, 1 X screenshot, and a 20 s vertical video that is one still image |

The chat says it is a movie business; "production house" is our reading. It never says which language the films are in.

### Photos
- All are casual phone pictures. No posters, film stills or set photos.
- WA0029 carries a Meta AI mark and WA0006 an AI-content mark. WA0028 is a composite. Keep all three off the team page.
- Best candidates: WA0014 (three men, two seated; strongest wide shot), WA0030, WA0009, WA0022 (crop the camera border), WA0020 (crop the mark), WA0007.
- Avoid or crop: WA0015 (number plate), WA0005 (other people), WA0016 (bystanders), WA0007 (another business's sign).
- Names and photos are out of order in the export. **Do not guess who is who**; have the client label one photo of each person.
- A one-hour shoot, three portraits against one dark wall with one light, would improve the site more than any animation.

## 2. Research

| Site | What I saw | Use |
|---|---|---|
| Hombale Films | Full-screen film footage, gold logo in the centre, floating bottom nav, big text revealed on scroll | Closest model: logo-led opening |
| A24 | Full-bleed still, film title set edge to edge over it, one button | One film per screen |
| NEON | Black, status label above the title, trailer and ticket buttons | Film status labels |
| Preymaker (Awwwards SOTD, 14 Nov 2026) | Dark macro image, one large line, logo and MENU only | Restraint, strong when there is little content |
| Mythri Movie Makers | WordPress poster grid, address and phone in footer. Its image area was blank in my capture | Public contact details; avoid the plain grid |
| Excel Entertainment | Illustrated bus as the home page | A single memorable idea |

Text-only findings: Hombale's cards show repeated genre tags and "Releasing Soon" on films dated back to 2014, so our status must come from data. Production Portugal and Monument (both Awwwards winners) never got past a coloured screen in my browser, so I draw nothing from them except a warning: **no blocking loader**. Geetha Arts did not resolve. Colours and layout were seen only on opening screens, in a roughly 800 px-wide pane.

**Name check (web search, not a legal search):** no Indian "SSS Movies" turned up. Similar: SSS Entertainment (US), SS Creations (Telugu). The client should check the banner name with the relevant film chamber; CBFC's application asks for a title registration letter from a chamber, association or council.

**Domain:** the .in registry reports **sssmovies.in available** on 2 Dec 2026. sssmovies.com is taken. Buy sssmovies.in now; it matches the email.

## 3. Design direction: "The Spotlight"

The client already pictures himself in a spotlight (WA0029 and the video). Make that the idea: **the site is a dark theatre and one projector beam reveals things.**

1. Home opens black. A beam crosses from the left and lights the logo, then the line under it. Under 2 s, never blocks scrolling, plays once per session.
2. On desktop the beam gently follows the pointer across the hero. Touch gets the still composition.
3. Scrolling, the beam lands on each founder portrait in turn.
4. Everything else stays still. No custom cursor, smooth-scroll library, 3D or autoplay sound.

| Token | Value | Use |
|---|---|---|
| Screen black | #0B0A09 | Background |
| Ivory | #F4EEDF | Text; also full ivory sections so it is not dark throughout |
| Brass | #C9A24B | Logo and thin details only |
| Vermilion | #C8321F | Status labels, primary button |

Type: **Anton** for titles, **Hanken Grotesk** for text, **Anek Telugu** only if Telugu is confirmed. Self-host the fonts. Portraits get one shared grade (low saturation, warm, dark edge) so mixed phone photos look related.

## 4. Pages

**Updated 3 Dec 2026:** five static pages built: Home, About, Films & Series, Distribution, Contact. Reference: yashrajfilms.com (structure only). Business: films, web series, film distribution. The table below is the earlier proposal.

| Page | Content | At launch? |
|---|---|---|
| Home | Spotlight hero, one-line introduction, current film or "First production: announcement soon", founders, contact | Yes |
| About | Story, founders with confirmed roles | Yes |
| Films | Status-labelled films; each gets /films/name with poster, cast, crew, trailer, stills | Only when one real film exists |
| Contact | Email, approved phone, WhatsApp, address, social | Yes |
| News / Casting | Announcements, audition calls | Later. Casting collects personal data; needs consent wording and an owner |

No invented films, awards, years, numbers or testimonials.

## 5. Tech stack (npm versions checked today)

| Part | Choice | Why |
|---|---|---|
| Framework | Astro 7.4 | Real HTML per page, so Google and WhatsApp link previews work for every film. A client-only React SPA would not give each film its own preview |
| Styling | Tailwind CSS 4.3 | Current, already familiar |
| Language | TypeScript 7.0 | Check `astro check` supports it first; otherwise pin the version Astro supports |
| Motion | CSS scroll-driven animation and view transitions; GSAP 3.15 only if the hero needs it | CSS motion is an enhancement: sources conflict on Firefox support, so content must be visible without it |
| Films data | Astro content collection (one Markdown file per film) | Typed status and dates; no CMS or database |
| Trailer | Click-to-load YouTube embed | Nothing from YouTube loads before a click |
| Enquiry | mailto and wa.me links | No backend |
| Hosting | Cloudflare Workers static assets | Static requests are free. Vercel Hobby is non-commercial only, so a client site there needs Pro |

Skipped: Next.js 16 (no server work), Three.js, Lenis, Sanity, admin panel. Add a CMS when the client wants to edit films themselves.

Targets: LCP under 2.5 s on mobile, hero JS under 60 KB gzipped, AA contrast, full keyboard use, reduced-motion version, checks at 360, 768 and 1440 px.

## 6. Build order

1. Client answers, domain, logo choice.
2. Static Home at phone and desktop size with the real logo and one portrait. **Client approves this before more pages.**
3. About, Contact.
4. Spotlight motion, reduced-motion version.
5. SEO: titles, share images, Organization data; Movie data per real film; sitemap.
6. Test on a real Android phone, deploy, connect domain, Search Console.

## 7. Message for the client

> Sir, website start cheyadaniki ivi kavali:
> 1. Name spelling: SSS Movies / ssS Movies? SSS full form enti?
> 2. Srinivasa Krishnappa garu, Sudhakar Reddy garu, Nadeem garu: okkokkari role (Producer / Director...) and okko photo meeda name
> 3. First movie plan: language, genre, launch date unte cheppandi. Announce cheyakudadhu ante cheppandi
> 4. Website lo pettalsina phone number and office address
> 5. About company: 4-5 lines
> 6. Instagram, Facebook, X, YouTube links
> 7. sssmovies.in domain available undi, konamantara?
> 8. Website language: English / Telugu / rendu?
> 9. Photos website lo use cheyadaniki permission OK na?

## 8. Risks
- **The password was posted in the WhatsApp group**, apparently for the X account. Change it, do not reuse it, turn on 2-step verification, and make the client the recovery owner.
- @ssSmovies4w looks like an auto-generated handle. Try for one matching handle on every platform before putting links on the site.
- No films yet, so this is a three-page launch site: "A new production house". The Films template can wait until the first announcement.
- Check the video's audio rights before any reuse.

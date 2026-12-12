# Landing Page Redesign — Apple Fitness+ & Strava Aesthetic

This change replaces the existing landing page with a complete redesign following Apple Fitness+ and Strava design patterns. The implementation includes five core sections (Hero, Features, Gallery, Social Proof, CTA) built with Tailwind CSS using a minimal palette of black (#0A0D0B), lime green (#74D834), and white. Large typography (text-7xl/8xl headings), generous whitespace, responsive mobile-first layout, and external images from Unsplash are core to the aesthetic. Build succeeds with no new TypeScript errors; preexisting lint issues in unrelated files persist unchanged.

**Watch for:**
- Routes are configured via path matching on `/landing` (not a proper router); this works for now but won't scale if more pages are needed.
- All hero and app store badge images are sourced from external URLs (Unsplash, hardcoded icons); Unsplash images may be subject to rate limits or removal.
- App Store and Google Play buttons are stylized stubs with placeholder SVGs and no actual navigation targets.
- Gallery carousel relies entirely on client-side React state; no keyboard navigation support.
- Testimonial avatars are stock photos from Unsplash with no sourcing or attribution beyond alt text.

**Verdict**: APPROVED

---

## High-level view

The landing page is composed as a vertical sequence of modular React components, each covering one behavioral concern: hero introduction, feature highlights, app showcase carousel, user testimonials with metrics, and final download call-to-action. Navigation is minimal—a fixed header with a logo and three anchor links for tablet and desktop, hidden on mobile. The color scheme and typography are applied consistently across all sections via inline Tailwind classes, with generous padding (py-24, py-32) creating the whitespace-heavy aesthetic. Responsive breakpoints (mobile, md, lg) preserve the layout hierarchy as viewport size increases. Each section references external image assets via unsecured HTTP URLs, which introduces a dependency on external services and potential performance variance. Buttons and interactive elements provide visual feedback through hover states and transitions, though interactive functionality (download buttons, app store links) are not wired to actual targets.

---

<details>
<summary>Issues (5)</summary>

1. **Path-based routing limitation** — The `/landing` route is detected via `window.location.pathname.includes('/landing')`, which is fragile and won't support multiple landing pages or nested routes. Consider adopting a formal router (React Router) if more pages are planned.

2. **External image dependencies** — All hero background and gallery images are loaded from Unsplash via HTTPS URLs. These images are outside your control and subject to rate limits, removal, or service changes. Consider downloading and hosting images locally.

3. **App Store stubs** — The App Store and Google Play download buttons render visual components with placeholder SVG icons but have no functional targets (`href="#"`). These should link to actual app store URLs or at least log placeholder clicks for analytics.

4. **Gallery keyboard accessibility** — The carousel navigation relies on click handlers for previous/next buttons and thumbnail selection, but no keyboard navigation (arrow keys, Enter) is implemented. Screen readers will see buttons but not carousel state.

5. **Testimonial sourcing** — Avatars and names are placeholder data (stock photos, fictional names like "María García"). Replace with real customer data or clearly mark as example content to avoid misleading viewers.

</details>

<details>
<summary>Details</summary>

### Typography and Color Consistency

Headline sizes escalate across sections: Hero uses text-7xl/8xl, Features and Social Proof use text-5xl/6xl, with descriptions at text-xl or text-2xl. Text is white or gray-300/gray-400 on the dark background. The accent color (lime green #74D834) is applied consistently to interactive elements, creating a cohesive visual language. Responsive prefixes (md:, lg:) adapt typography and spacing across breakpoints, though support for very small (< 320px) or very large (> 2560px) viewports is untested.

### Hero Section Aesthetic

The hero occupies full viewport height with a background image overlaid by a dark gradient (black/40 to black/50 to #0A0D0B), ensuring headline readability. The main CTA button uses lime green fill with black text; a secondary white-bordered button provides an alternative. Trust badges (500K+ downloads, 4.8★ rating, 10K+ active users) are rendered as simple text with green bullet indicators. A bounce animation on the scroll indicator adds subtle motion cueing, and the layout is vertically centered within full available space.

### Features Section Grid and Spacing

Three features are arranged in single-column on mobile and 3-column grid on desktop with large vertical gaps (gap-12 on lg, gap-8 on md). Each card centers an icon (w-16 h-16 in lime green) in a rounded container, then stacks title and description below with generous line height and width. A full-width featured image spans below the grid, reinforcing the app aesthetic.

### Gallery Carousel Interaction Model

The carousel displays four screenshots in a large main viewport with thumbnail navigation below. Navigation buttons are overlay controls; clicking advances the carousel and updates the main image, description, and thumbnail highlight. Clicking a thumbnail directly jumps to that slide. State is held in React (currentIndex), and UI updates synchronously with no preloading strategy. The active thumbnail is visually distinguished by a lime green border and scale-105 zoom. No keyboard shortcuts (arrow keys, Enter) or accessibility labels for carousel state are present.

### Social Proof: Stats and Testimonials

The social proof section is bifurcated. The first subsection displays four large stats (500K+, 4.8★, 10K+, 50M+) in a 2-column grid on mobile, 4-column on desktop, with text-4xl/5xl font-black in lime green, set in darkened containers with subtle borders. The testimonials subsection below shows three cards in a responsive 1-column to 3-column grid, each featuring a 5-star rating (all filled in lime green), a quote, and an author block with an Unsplash avatar and role label. The testimonials are purely static; no rotation or carousel behavior is implemented despite the standard pattern of rotating reviews.

### CTA Section: Final Push and App Store Integration

The final CTA uses the same dark background with decorative lime green gradient blurs (opacity-10) for subtle visual interest. The headline is centered and large (text-6xl/text-7xl). Two buttons are offered: a primary lime green "Descargar Ahora" button with a download icon, and a secondary bordered button for "Ver Más Detalles." Below, two app store badges appear—one for App Store and one for Google Play—styled with black backgrounds, borders, and inline hardcoded SVG icon paths (not from lucide-react). The badges include tertiary text ("Descargar en") and an arrow icon. All app store links have href="#", providing no actual navigation. A system requirement note appears as footer text.

### Routing Integration and Navigation Structure

The Landing page is integrated via a simple routing check in main.tsx: `window.location.pathname.includes('/landing')` determines whether to render the Landing component or the main App. The Landing component includes a fixed header with the logo and navigation anchors (#features, #gallery, #testimonials) for desktop/tablet, hidden on mobile. The header uses a dark semi-transparent background (bg-[#0A0D0B]/80) with backdrop blur. Each section in the Landing page is wrapped with an id matching the header's anchor links, enabling smooth scroll-to navigation. The footer includes static links (Privacidad, Términos, Contacto, Blog) with no functional targets.

### Responsive Design and Mobile-First Approach

The layout follows Tailwind's mobile-first paradigm: base styles apply to small screens, then md: and lg: breakpoints override for larger viewports. Typography scales smoothly (text-7xl on small, text-8xl on larger), padding increases (py-24 to py-32), and grids shift from 1 column to 2 or 3 columns at breakpoints. Buttons switch from stacked (flex-col) to horizontal (flex-row) layouts, and the fixed header nav is hidden on mobile (hidden md:flex). All sections use full viewport width (w-full) with horizontal padding (px-6), and max-width containers prevent text from stretching on ultra-wide displays.

</details>

---

## File Map

<details>
<summary>Files Changed</summary>

- `src/pages/Landing.tsx` — New landing page root component orchestrating Hero, Features, Gallery, SocialProof, and CTA sections with fixed header, footer, and anchor-based navigation.
- `src/components/landing/Hero.tsx` — Full-height hero section with background image overlay, text-7xl/8xl headline, trust badges, dual CTAs, and scroll indicator.
- `src/components/landing/Features.tsx` — 3-feature grid with icons, h3 titles, descriptions, and a full-width featured image; responsive single-column on mobile.
- `src/components/landing/Gallery.tsx` — Carousel component with large image viewport, previous/next buttons, thumbnail navigation, slide counter, and caption overlay.
- `src/components/landing/SocialProof.tsx` — Stats grid (4 items) and testimonials grid (3 cards) with star ratings, quotes, and author avatars.
- `src/components/landing/CTA.tsx` — Final call-to-action section with centered headline, dual buttons, app store badges (SVG icons), and system requirements text.
- `src/main.tsx` — Routing logic added: checks `window.location.pathname.includes('/landing')` to determine whether to render Landing or App component.

Full diff: `git diff main...HEAD`

</details>

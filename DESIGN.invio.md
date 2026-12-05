# Invio design reference

Public interface of Invio, a Vietnamese wedding invitation builder. The homepage uses wedding photography and formal serif type, while the catalog, sign-in screen, and slideshow editor use compact controls suited to their tasks. This reference is based on the public site observed on 1 December 2026. [Invio](https://invio.click/)

## Color

These values come from the homepage stylesheet. The role names describe where the colors appear in the public interface.

| Role | Shipped CSS variable | Light | Dark |
| --- | --- | --- | --- |
| Main canvas | `--color-ivory` | `#FFFBF8` | `#17121B` |
| Tinted section and hero gradient | `--color-petal` | `#FFF4F1` | `#241A24` |
| Card surface | `--color-white` | `#FFFFFF` | `#251C26` |
| Headings and main text | `--color-plum` | `#2B2433` | `#FBF3F7` |
| Primary action and emphasis | `--color-rose` | `#C42F55` | `#F2678F` |
| Divider | `--color-line` | `#EFE6DE` | `#43333D` |
| Check marks and secondary accents | `--color-mint` | `#2F8A63` | `#5FD39F` |

The hero blends petal into ivory with soft rose, peach (`#F29A6B`), and mint glows. The five-step walkthrough uses a distinct mint-tinted surface (`#EEF7F2` light, `#132019` dark). Dark mode lifts the rose accent to a brighter pink and keeps the decorative photo frames white. The header exposes a sun/moon theme control.

## Typography

| Use | Family | Observed treatment |
| --- | --- | --- |
| Hero heading | Cormorant Garamond | Weight 500, `clamp(44px, 7vw, 84px)`, 1.02 line height, −1px tracking. The opening phrase is upright and the second phrase is rose italic. |
| Main section headings | Cormorant Garamond | Weight 500, typically `clamp(32px, 4.2vw, 50px)`, 1.1 line height. |
| Section labels | Cormorant Garamond | 20px rose italic in the pricing and FAQ sections. |
| UI and body copy | Be Vietnam Pro | Base 16px/24px. Hero body is 17px with about 28px line height and a 560px maximum width. |
| Navigation and action labels | Be Vietnam Pro | Desktop navigation is 13.5–14px. Hero actions use 16px at weight 600. |

Vietnamese diacritics appear throughout the display copy and controls. The hero balances headline line lengths within a 760px maximum width.

## Layout and responsive behavior

| Viewport threshold | Observed change |
| --- | --- |
| Below 640px | Main sections generally use 20px gutters. The header shows a wordmark, theme switch, create button, and menu button. The hero actions stack and the social proof wraps. |
| 640px (`40rem`) | Main gutters increase to 24px. Typical feature, walkthrough, and pricing sections increase vertical padding from 64px to 96px. |
| 768px (`48rem`) | The first pair of decorative hero photos appears. |
| 1024px (`64rem`) | The centered navigation pill replaces the menu button. Pricing moves from one column to three, and the walkthrough places its step list beside a phone mockup. |
| 1280px (`80rem`) | Four additional decorative hero photos appear around the central content. |

The header is sticky and measured 68px tall at both captured widths. Featured templates and the walkthrough have containers capped at 1200px. Pricing uses 1100px and the FAQ uses 820px. The hero photos sit in a separate decorative layer with a 1320px cap.

## Homepage composition

1. **Header and hero.** A small envelope mark and serif wordmark anchor the header. The desktop navigation sits in a tinted pill with a filled rose active item. The hero centers a template-count pill, two-part headline, short description, two actions, social proof, and a scroll cue.
2. **Template discovery.** A featured carousel pairs portrait invitation covers with style, name, and view count, plus a route to the full catalog. A separate gallery shows invitation examples where wedding photography carries the composition.
3. **Features and walkthrough.** Four feature summaries precede a five-step walkthrough. The list covers choosing a template, entering wedding details, adding photos and music, enabling RSVP and gifts, and sharing the invitation. The adjacent phone preview illustrates the selected step.
4. **Pricing and FAQ.** The plans go from a neutral Free card to a rose-outlined Basic card and a filled rose Premium card. The FAQ uses a single column of disclosure rows.
5. **Closing action and footer.** The final invitation-creation action sits on a blush gradient. The footer groups product, support, company, and policy links. A round support shortcut sits at the lower right.

## Components and interaction

| Component | Observed design and states |
| --- | --- |
| Primary action | Rose pill with a light gradient treatment, white text, and optional trailing icon. The hero button is 52px high with 28px horizontal padding. |
| Secondary action | White or theme-surface pill with a thin rose outline, rose label, and optional leading icon. It matches the primary action’s height. |
| Decorative photography | Tilted 4:5 prints with white frames, deeper bottom margins, rounded corners, and soft shadows. The homepage uses portraits, ceremony details, and venue photographs. These images are hidden from assistive technology. |
| Walkthrough step | 22px corner radius. The expanded step gets a rose border, a shadow, and additional vertical padding. The button exposes its expanded state. |
| Pricing card | 28px corner radius and 28–32px padding. The cards distinguish the middle plan with a rose outline and the top plan with a filled rose surface. |
| FAQ row | 20px corner radius with a thin ring. A question button controls its answer region. |
| Motion | The shipped hero markup includes staggered heading entrances and delayed photo reveals. The walkthrough advertises auto-advance and direct step selection. Animation timing and reduced-motion behavior throughout the site remain unverified. |

## Related public screens

| Screen | Design pattern |
| --- | --- |
| Template catalog | Search and sorting sit alongside filters for style, plan, background tone, featured attributes, and included sections. Cards route to preview or creation. [Catalog](https://invio.click/mau) |
| Device preview | A toolbar offers previous/next navigation, phone, tablet, laptop, and large-screen presets, plus links to the standalone demo and template-based creation. [Mộc Thư preview](https://invio.click/mau/moc-thu) |
| Guest invitation | The selected template defines the presentation. The Mộc Thư demo uses a letter-opening control and has sections for event details, photos, dress code, schedule, RSVP, wishes, and gifts, with a music toggle and links to maps and calendar. [Mộc Thư demo](https://invio.click/mau/moc-thu/xem) |
| Slideshow editor | A preview stage, scene timeline, playback controls, and panels for templates, photos, text, effects, music, and export. Scene controls include duration, transition, motion, reordering, and duplication. [Slideshow editor](https://invio.click/trinh-chieu) |
| Sign-in | Google sign-in and an email verification-code form. [Sign-in](https://invio.click/dang-nhap) |

## Evidence and scope

- REA homepage captures at 1440 × 950 light (`ev_dd187be6c71ad60447a66a83913305d0637e1e0449440291ee3371fd3360d421`), 390 × 844 light (`ev_47bf7e863714e648d45a18d19567fa4634715607f73edce5b5738c83db00b3f5`), and 1440 × 950 dark (`ev_f3f4ebb3843e91db838f6946edf577f955565463b76017963401dbbb7f57c99d`). Measurements also use computed styles and media queries from the public homepage. [Homepage](https://invio.click/)
- Related screen observations use earlier REA captures for the catalog (`ev_3dbe34b6`), preview (`ev_775babed`), guest demo (`ev_7806d882`), slideshow (`ev_d9526447`), and sign-in (`ev_21a1ecd2`). Signed-in editing and publishing, RSVP submission, payments, and completed video exports remain unverified.
- For the workspace's own screens, consult its [Penpot design](https://design.penpot.app/?screen=workspace&team-id=d3aee43a-8d21-8092-8008-e84bb59ece6c&file-id=d3aee43a-8d21-8092-8008-e85259a3f418&page-id=d3aee43a-8d21-8092-8008-e85259a3f419&layout=layers).

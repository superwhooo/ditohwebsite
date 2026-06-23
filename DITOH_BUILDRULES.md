# DITOH Build Rules v0.1

*"Build the foundation. Then build the experience."*

---

## Rule 01 — Components First

Every meaningful section gets its own component.

### Good

* HomeHero
* StrangeForms
* CurrentBuildStatus
* Navigation

### Bad

* 500 lines inside page.tsx

---

## Rule 02 — CSS Modules Only

Each component gets:

```text
ComponentName.tsx
ComponentName.module.css
```

Avoid giant page-level CSS files.

---

## Rule 03 — No Global Element Styling Inside Modules

Inside:

```text
Component.module.css
```

Never write:

```css
h1 {}
h2 {}
p {}
ul {}
li {}
a {}
```

Instead:

```css
.heading {}
.text {}
.list {}
.link {}
```

And apply them explicitly:

```tsx
<h2 className={styles.heading}>
```

---

## Rule 04 — Globals Are Sacred

globals.css should contain only:

* resets
* html
* body
* a
* img
* utility classes
* layout helpers

No component styling.

No page-specific styling.

---

## Rule 05 — Variables Live In One Place

All design tokens belong in:

```text
styles/
└── variables.css
```

Examples:

```css
--color-bg
--color-text
--color-accent

--font-display
--font-body
```

Never hardcode design values inside components if they belong in the design system.

---

## Rule 06 — Navigation Is A Component

Navigation exists once.

Never duplicated.

Never copied.

Every page inherits it.

---

## Rule 07 — Layout Controls Structure

layout.tsx owns:

* Navigation
* Main Wrapper
* Metadata
* Future Footer

Pages only provide content.

---

## Rule 08 — One Job Per Component

### Bad

```text
HomeHero
├── Hero
├── Services
├── About
├── Footer
```

### Good

```text
HomeHero
ServicesPreview
AboutPreview
Footer
```

Small pieces.

Composable pieces.

---

## Rule 09 — Build Structure Before Style

Order of operations:

```text
Structure
↓
Content
↓
Layout
↓
Visual Design
↓
Animation
↓
Polish
```

No parallax before content.

No motion before layout.

No fancy before foundation.

---

## Rule 10 — Commit When Something Meaningful Works

Examples:

* Navigation Complete
* Homepage Structure Complete
* Services Page Complete
* Contact Interaction Complete

Commit.

---

## Rule 11 — Build Rooms, Not Pages

The DITOH website is a collection of rooms.

```text
Home
Services
Work
About
Contact
```

Each room should:

* have a purpose
* communicate one idea clearly
* feel intentional

---

## Rule 12 — No Magic Numbers

If you find yourself writing:

```css
margin-top: 137px;
left: 413px;
```

Stop.

Something is probably wrong.

Fix the structure instead.

---

## Rule 13 — Ship It

If we've spent more than 20 minutes tweaking a font size:

Ship it.

Move on.

Nobody visiting the website will know the difference.

---

## Rule 14 — Function Before Atmosphere

Before adding:

* parallax
* animation
* blur
* lighting
* hover effects
* workbench objects

Ask:

> Does the page already work without them?

If not, fix the page first.

---

## Rule 15 — DITOH Is Human

Never write like a corporate brochure.

Never write to impress.

Write to connect.

If a sentence sounds like it came from a marketing agency generator, delete it.

---

## Rule 16 — Curiosity, Confidence, Delight

Every page should leave visitors with at least one of these feelings:

* Curiosity
* Confidence
* Delight

Ideally all three.

---

## Rule 17 — Our Work? We Take Seriously.

Ourselves?

Not so much.

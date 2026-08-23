# Blueprint — Design Brief v3 ("Load-bearing")

Required by the product spec (§4): exact values, the typefaces, a wireframe,
and a self-critique against the "does this look like any other SaaS app" test.

v1 and v2 of this brief specified an *architectural drafting* identity — navy
on cream, graph-paper backgrounds, corner registration marks, mono
annotations, square corners. It described the product's **name** rather than
its **claim**, and it landed squarely on a look that is now generic: hairline
rules, zero radius, uppercase mono eyebrows. v3 replaces it. The v2 design is
preserved on the `v2.0-snapshot` branch.

## Identity

**Load-bearing.** The product's actual claim is that the structure holds under
a year's weight — that you stop rebuilding every January. So the interface
stops drawing lines and starts placing **mass**: heavy slabs on coloured
ground, separated by space rather than borders, stacked footing-upward.

Three consequences run through everything:

- **Raised vs. recessed.** A card is a slab lifted off the ground. An input is
  a well recessed into a slab. Nothing is a bordered box.
- **The ground is a colour, not a neutral.** Pale lichen, so the white slabs
  read as objects placed on something rather than as regions of the page.
- **The accent is a marking, not a highlight.** Hi-vis yellow appears only as
  a *fill beneath near-black type* or a solid position marker — never as
  coloured text. That constraint is what keeps it legible and rare.

## Colour

| Token          | Hex                    | Use                                          |
| -------------- | ---------------------- | -------------------------------------------- |
| `--field`      | `#C9D3BF`              | Pale lichen — page ground                    |
| `--field-deep` | `#B6C2AB`              | Ground one step down — wells, tracks, chips  |
| `--slab`       | `#FCFCFA`              | Raised mass — cards, panels                  |
| `--bedrock`    | `#18231B`              | Deep spruce — heavy mass, primary fills      |
| `--ink`        | `#101409`              | Type                                         |
| `--moss`       | `#4A5645`              | Secondary type                               |
| `--moss-faint` | `#6D7868`              | Tertiary type, placeholders                  |
| `--hivis`      | `#EDC42B`              | The one accent — **fill only, never type**   |
| `--brick`      | `#8E3B2B`              | The single alarm colour                      |

Deliberately excluded: cream + high-contrast serif + terracotta; near-black
with a single acid accent; broadsheet hairlines. Those are the three looks
that show up regardless of subject, and two of them described v2.

Contrast (WCAG AA): ink on field ≈ 13.6:1 ✓; **moss on field ≈ 4.95:1 ✓**
(secondary type is set dark enough to clear AA on the bare ground, not just on
slabs — the hero's argument is set on ground); ink on hi-vis ≈ 11.2:1 ✓;
`#F2F4EF` on bedrock ≈ 14.8:1 ✓. Re-check if any value shifts.

## Typography

Mono is gone entirely — it was the clearest tell of the old identity.

1. **Archivo Variable** (`wdth` 62–125%, `wght` 100–900) carries the whole
   interface from one family:
   - `.display` — width 118%, weight 800, tight tracking. Headings only. Heavy
     and expanded reads as mass, not annotation.
   - `.display-sm` — width 112%, weight 700. Card and section titles.
   - `.label-technical` — width 88%, weight 700, 11px, 0.1em, uppercase. The
     eyebrow, compact rather than letterspaced.
   - Body/UI at normal width, with tabular numerals set globally.
2. **Source Serif 4 Variable** carries the argument: method descriptions,
   citations, the hero's case, honest caveats. Setting the evidence in a
   reading face and the interface in a grotesque separates *what the product
   claims* from *what the product is*.

## The signature: the year bar

```
Week 34 of 2026                                    19 weeks left
███████████████  ███████████████  ██████████▐▌░░░░  ░░░░░░░░░░░░░░
Q1               Q2               Q3               Q4
```

Every week of the year as a bar, grouped by quarter, with the week you are
standing in flagged in hi-vis. It states the whole product argument as one
object: the year is finite, most of it is already spent, and there is exactly
one place you can act from. It appears in the landing hero (as the plinth the
headline stands on) and at the top of the dashboard, so the marketing promise
and the tool are visibly the same thing. Server-rendered, no client JS.

## The stack

The landing page's five layers render as five slabs, each stepping in on the
one below it. The numbering (01–05) earns its place here because the layers
are a real dependency order the product asserts — direction before execution,
execution before review — not decoration. In each course the *promise* is the
heading and the layer's name is demoted to an eyebrow: people choose an
outcome, not an address.

## Wireframe — landing

```
┌──────────────────────────────────────────────────────────┐
│ BLUEPRINT▁▁▁         Methods  Pricing  Log in  [Start ▸] │
├──────────────────────────────────────────────────────────┤
│ ANNUAL PLANNING SYSTEM                                   │
│                                                          │
│ Stop rebuilding your                                     │
│ life system every                                        │
│ January.                                                 │
│                                                          │
│ ‹serif argument, 2 paragraphs, max 2xl›                   │
│ [Start your year ▸]  [Read the methods & sources]        │
│                                                          │
│ ┌──── slab ───────────────────────────────────────────┐  │
│ │ Week 34 of 2026                      19 weeks left  │  │
│ │ ████████  ████████  █████▐▌░░░  ░░░░░░░░            │  │
│ │ Q1        Q2        Q3          Q4                  │  │
│ └─────────────────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────┤
│ THE FRAMEWORK                                            │
│ Five layers. Ten methods. You build the stack.           │
│                                                          │
│ ┌─ 01 ─ DIRECTION ──────────┬─ methods ──────────────┐   │
│ └───────────────────────────┴────────────────────────┘   │
│   ┌─ 02 ─ BIG MOVES ────────┬─ methods ────────────┐     │
│   └─────────────────────────┴──────────────────────┘     │
│     ┌─ 03 ─ EXECUTION ──────┬─ methods ──────────┐       │
│     └───────────────────────┴────────────────────┘       │
│       ┌─ 04 … ┐   ┌─ 05 … ┐        (each steps in)       │
├──────────────────────────────────────────────────────────┤
│ ███ footer: the one full-bleed heavy mass ███            │
└──────────────────────────────────────────────────────────┘
```

## Motion

One idea: **mass settles**. A single `settle` keyframe (14px rise + fade,
620ms, ease-out) on the hero headline and module titles; a 260ms route fade;
a 2px lift on slab hover. No scroll-jacking, no parallax, no staggered
choreography. All of it is disabled under `prefers-reduced-motion`.

## Self-critique

*Does this look like any other SaaS app?* No blue/purple gradient, no glass
cards, no drop shadows, no pill-shaped hero badge, no dark mode with a neon
accent. The ground is a saturated sage rather than white or cream, the display
face is a heavy expanded grotesque rather than a fashionable serif, and the
accent is a hi-vis yellow used exclusively as a fill.

*Where is the risk?* The yellow. It is the hardest accent to use accessibly,
which is why almost nobody picks it. The fill-only rule is what makes it work,
and it is enforced in the tokens (`--accent-foreground` is ink, not white) and
in the chart component, where the one place yellow had been used as text was
changed to ink.

*What was removed?* Corner registration marks, the graph-paper background, the
mono type role, and every hairline used for structure rather than division.
Each of them was doing decoration that the ground colour and spacing now do
better.

# Automotive Page Portfolio

I build automotive pages that connect search intent to useful shopping and service information. This collection contains 32 sanitized examples across eight page types, with an offline gallery and eight screenshots.

## Start here

[Open the portfolio gallery](https://MattTedesco.github.io/dealership-page-portfolio/), or run `python3 -m http.server 8000` from this repository and open [the local gallery](http://localhost:8000/). The gallery links to every page and the source remains easy to inspect. Most examples also open directly from disk; the JSON-driven offer example needs the local server.

The examples originated as full documents or CMS fragments. Wrapper markup, locally bundled vehicle and service imagery, and companion styles were added for standalone previews. These previews show the structure and content patterns; they are not pixel-for-pixel captures of the original production sites.

## Featured examples

### Luxury offer page

[Open HTML](lease-and-finance/mercedes-benz-gla-lease-and-finance-offers.html) · [Screenshot](screenshots/01-mercedes-benz-gla-lease-and-finance-offers.jpg)

![Luxury offer page preview](screenshots/01-mercedes-benz-gla-lease-and-finance-offers.jpg)

A long-form offer experience with trim cards, disclosures, responsive sections, and interaction patterns.

### Hybrid model research

[Open HTML](model-research/2026-honda-accord-hybrid-models.html) · [Screenshot](screenshots/02-2026-honda-accord-hybrid-models.jpg)

![Hybrid model research preview](screenshots/02-2026-honda-accord-hybrid-models.jpg)

Four-trim comparisons, feature lists, specifications, and model-level shopping paths.

### Maintenance reference

[Open HTML](maintenance-schedules/ford-bronco-maintenance-schedule.html) · [Screenshot](screenshots/03-ford-bronco-maintenance-schedule.jpg)

![Maintenance reference preview](screenshots/03-ford-bronco-maintenance-schedule.jpg)

Interval tables, severe-use guidance, and FAQ content in an organized service reference.

### Service education

[Open HTML](service/cooling-system.html) · [Screenshot](screenshots/04-cooling-system.jpg)

![Service education preview](screenshots/04-cooling-system.jpg)

Symptom explanations, repair context, appointment paths, and service-area structured data.

### Local discovery page

[Open HTML](local-landing-pages/volkswagen-dealer-city-page.html) · [Screenshot](screenshots/05-volkswagen-dealer-city-page.jpg)

![Local discovery page preview](screenshots/05-volkswagen-dealer-city-page.jpg)

A fictional city landing page with business details, shopping paths, and local intent copy.

### Certified vehicle shopping

[Open HTML](used-and-certified/certified-pre-owned-cdjr.html) · [Screenshot](screenshots/06-certified-pre-owned-cdjr.jpg)

![Certified vehicle shopping preview](screenshots/06-certified-pre-owned-cdjr.jpg)

A certification explainer that connects buyer questions to model and inventory sections.

### Spanish-language buyer FAQ

[Open HTML](blog-and-guides/preguntas-frecuentes-precios-transparentes.html) · [Screenshot](screenshots/07-preguntas-frecuentes-precios-transparentes.jpg)

![Spanish-language buyer FAQ preview](screenshots/07-preguntas-frecuentes-precios-transparentes.jpg)

A Spanish editorial page with pricing questions, disclosure explanations, and FAQ markup.

### Multi-model specials

[Open HTML](specials-and-commercial/new-ford-specials.html) · [Screenshot](screenshots/08-new-ford-specials.jpg)

![Multi-model specials preview](screenshots/08-new-ford-specials.jpg)

A reusable specials layout with an offer catalog and multiple model entry points.

## All examples

| Type | Pages | What to inspect |
| --- | ---: | --- |
| [Lease & finance](lease-and-finance/) | 4 | Model offers, disclosures, conversion paths, and a local JSON-driven offer component. |
| [Model research](model-research/) | 6 | Trim comparisons, feature panels, buying questions, and structured model content. |
| [Maintenance schedules](maintenance-schedules/) | 4 | Service intervals, specification tables, owner guidance, and FAQ markup. |
| [Service](service/) | 5 | Focused service explanations, symptom guides, appointment calls to action, and business schema. |
| [Local landing pages](local-landing-pages/) | 4 | Fictional service areas, directions, inventory paths, and local business markup. |
| [Used & certified](used-and-certified/) | 3 | Pre-owned shopping guidance, certification explanations, and inventory entry points. |
| [Articles & guides](blog-and-guides/) | 4 | Vehicle comparisons, buyer education, and an original Spanish-language FAQ layout. |
| [Specials & commercial](specials-and-commercial/) | 2 | Multi-model specials and work-vehicle comparisons for different shopping needs. |

## Implementation details

- HTML and scoped CSS for CMS delivery, with separate preview styles for missing platform dependencies.
- JSON-LD business, breadcrumb, FAQ, collection, and offer patterns where present. Markup can help describe content; this portfolio makes no claim of measured search or AI-answer performance.
- A Ford Maverick example that reads fictional local data from `assets/sample-offers.json`, demonstrating offer refreshes without editing page layout.
- Responsive comparison tables, native FAQ disclosures, trim cards, and selected browser interactions. Buttons and forms that would contact a dealership are disconnected in the preview.

## Sanitization and scope

Original dealer identities and contact destinations have been replaced. Dealerships use names such as Ford of My Town and Honda of My Town, the demonstration address 123 Main St, NY NY 10001, and service areas Manhattan, Brooklyn, Queens, The Bronx, and Staten Island. Tracking hooks, asset buckets, and identifying CSS aliases remain removed. All dealership destinations use reserved `.example` domains. Vehicle, trim, and service images are included as local files in assets/images/. The public collection does not map examples back to individual clients.

Historical offer figures, vehicle specifications, maintenance advice, tax copy, and external reference links have not been revalidated for present-day use. They remain solely as archived content examples. Inventory widgets and CMS shortcodes do not have a live backend. The images are representative vehicle and service artwork from the page builds. Some imagery depicts a nearby model year; it illustrates the page design.

This directory is a curated snapshot. Publishing it to a branch does not remove old commits, other branches, cached pages, or copies of an earlier archive.

## Rights

No open-source license is granted for the portfolio page content. All rights reserved. Brand and model names remain to describe the examples; they do not imply an affiliation or endorsement.

More of my work: [matthewwtedesco.com](https://matthewwtedesco.com/).

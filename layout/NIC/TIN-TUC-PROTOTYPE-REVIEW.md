# Prototype and rollout review — Subpages

## Scope
Three distinct design systems have been applied to all 309 subpages in the three layout copies: 59 Vietnamese and 44 English pages per copy. Homepages and seven dated design drafts in each folder were left unchanged.

## What changed
Each brand has its own `assets/css/subpage-brand.css`, loaded only by pages with `body.subpage`. Rules provide page-level compositions for editorial content, document and news lists, product/event cards, organization/contact content and forms. Existing page content, links, header/footer markup, JavaScript, navigation and data attributes remain in place.

## Design direction
- NIC: editorial lanes, clear lead story, restrained panels, compact metadata.
- SIHUB: discovery panels, card groupings, connected next steps.
- VDC: crisp showcase grids, visible boundaries, action-oriented forms.

## Scope and validation limits
Page files were updated to load the corresponding local stylesheet, including correct relative paths for English pages. No browser-based visual review or interaction test has been performed in this rollout. The separate source checkout still has root pages marked deleted in Git; the three `layout/` copies contain the pages updated here.

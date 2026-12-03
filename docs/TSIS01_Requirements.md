# TSIS 01 — Personal portfolio
Dauren Shaldarbek · Checkpoint 01 · Draft for review

## Scope

A portfolio for a lecturer or reviewer who wants to understand what Dauren studies, what he has built, and how he approaches engineering work. The website will use Kazakh, Russian and English. Start with KBTU, selected coursework, Smart Campus and Money Report. Include interests, future plans, and a public professional link. Dauren identified his KBTU school as the School of Information Technology and Engineering (Школа информационных технологий и инженерии / Ақпараттық технологиялар және инженерия мектебі). Dauren is currently in his third year and identifies his program as «Информационные системы (ИС)». Working translations: «Ақпараттық жүйелер» (KK) and “Information Systems” (EN). Confirm the previous secondary school and any achievements before publication.

## Requirements

| ID | Expected behavior |
|---|---|
| FR-01 | The home section introduces Dauren and links to education and projects. |
| FR-02 | Education shows KBTU, the School of Information Technology and Engineering, the third year, the provided program name, and the previous secondary school once confirmed. |
| FR-03 | The learning section describes selected coursework and skills. |
| FR-04 | Project cards explain Smart Campus and Money Report, with personal contributions clearly stated. |
| FR-05 | The interests section covers confirmed activities, achievements and future plans. |
| FR-06 | The visitor can change languages from any section and stay at the same section. |
| FR-07 | The contact section provides a verified public professional link and a short privacy note. |
| FR-08 | Navigation and project links open the correct sections or public resources. |
| NFR-01 | At 360, 768 and 1440 px, no content causes horizontal page overflow. |
| NFR-02 | A keyboard user can reach and operate every navigation item and language control, with visible focus. |
| NFR-03 | Text contrast meets 4.5:1 for normal text and 3:1 for large text. Meaningful images have alternative text. |
| NFR-04 | Published content excludes student ID, home address, personal phone number and grades. |
| NFR-05 | The public release loads over HTTPS without mixed content or exposed credentials. |
| NFR-06 | The project has separate content files for the three languages and documented editing instructions. |
| NFR-07 | The first page loads with at most 500 KB of transferred assets in a clean browser session. |

## User stories and acceptance checks

| Story | Given | When | Then |
|---|---|---|---|
| US-01 · Quickly understand the portfolio | I open the home page | I read the introduction | I can find the education and projects links. AC-01 / FR-01 |
| US-02 · Understand education and skills | I have opened the education section | I review the learning timeline | I see the confirmed school, major, and selected coursework. AC-02 / FR-02, FR-03 |
| US-03 · Review a project | I am looking at the projects section | I open a project card | I see its purpose and Dauren’s contributions, and any linked resource opens. AC-03 / FR-04, FR-08 |
| US-04 · Use my preferred language | I am reading a project in English | I switch to Kazakh or Russian | The heading, labels and content switch language, and I remain at that project. AC-04 / FR-06 |
| US-05 · Learn about plans | I navigate to interests | I read the section | I can distinguish current activities from future goals. AC-05 / FR-05 |
| US-06 · Find a safe way to contact Dauren | I open the contact section | I select the professional link | The correct public profile opens and no private contact details are displayed. AC-06 / FR-07, NFR-04 |

## First two iterations

1. Define content and privacy boundaries. Confirm personal details. Prepare sitemap, desktop/mobile wireframes and editable UML. Build the first local version with all three languages.
2. Check translations, links, keyboard navigation and responsive layouts. Run at least 12 documented tests and collect feedback from one real tester. Fix verified findings, publish through InfinityFree, and prepare the five submission items.

Record the actual teacher feedback and resulting changes after each checkpoint. Checkpoint 01 is prepared for review. No approval, manual testing or deployment has been recorded yet.

## Privacy and risk register

- Public draft: name, KBTU, selected coursework, project descriptions and professional GitHub profile.
- Confirm before publication: previous secondary school, accomplishments, activity descriptions and any photographs.
- Omit: student ID, grades, private contact details and credentials. Check the existing project repositories for these fields before linking to them from the portfolio.
- Main risks: incomplete translations, accidental disclosure, inaccessible controls and hosting limits. Check all three languages, review each outgoing link, test with keyboard and mobile widths, and verify the final site on InfinityFree.

## Education source

- [KBTU — Школа информационных технологий и инженерии](https://kbtu.edu.kz/ru/shkoly/shkola-informatsionnykh-tekhnologij-i-inzhenerii). Use for institutional details. Year and program name were provided by Dauren.

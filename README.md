# CRA Ready EU

An independent, local-first public-interest toolkit for preparing for the EU Cyber Resilience Act (Regulation (EU) 2024/2847). Designed for product security teams, software developers and SMEs. Not an official EU resource, a legal opinion, or a certification service.

## Try a sample review

[Open the live planner](https://vedkolambkarterna-ops.github.io/cra-ready-eu/). Use a fictional product such as Demo Sensor 1.0. Mark the risk assessment as reviewed and add “Sample risk register, revision 1” as evidence. Leave the other items untouched.

The progress display should show one reviewed item out of fourteen. Export the evidence plan and check that the item with ID `risk` contains your note. The other items still need review.

```mermaid
flowchart TD
    A["Scope answers"] --> B["Planning note"]
    B --> C["Checklist and evidence"]
    C --> D["Local JSON download"]
```

## Use it

Open `index.html` in a browser. No server, account, API key, installation or internet connection is required to use the toolkit. Official reference links require internet access. Inputs live in the current page; download an evidence plan before closing. Do not enter confidential vulnerability details in shared files.

- Scope triage identifies questions for further review, including the distinction between manufacturers, importers, distributors and open-source software stewards.
- Fourteen selected manufacturer evidence areas link to articles and annexes. The progress bar is a workflow count, not a compliance determination.
- Article 14 reporting planner calculates indicative UTC outer limits for early warning, main notification and final reports based on the appropriate user-provided anchor date.
- Export a JSON evidence plan or print the current checklist.

## Verify and test

```sh
node test-core.js
node --test test-planner.js
```

The core is covered by 12 assertions. Browser UI, accessibility and legal interpretation have not undergone independent audits. The planner is not a reporting system. In unusual timing scenarios (including a final-report anchor preceding awareness), consult the appropriate experts rather than relying on the calculator. Notify without undue delay.

## Try the planner

Select **Severe product-security incident**. Enter 30 January 2027 at 10:00 UTC for awareness and 31 January 2027 at 10:00 UTC for submission. Select **Calculate planning dates**. The final report field should show `2027-02-28T10:00:00.000Z`. Edit either time and the previous result clears until you calculate again.

## Check leap-year handling

Compare the calculator’s output for two January submissions. The final report date lands on the last day of February in each year, preserving the UTC time. This checks calendar arithmetic only.

Run from the repository root in Bash or Zsh.

```sh
node <<'JS'
const { deadlines } = require('./core')
for (const year of [2027, 2028]) {
  const aware = year + '-01-30T10:00'
  const submitted = year + '-01-31T10:00'
  console.log(deadlines('incident', aware, submitted).finalReport)
}
JS
```

Expected output

```text
2027-02-28T10:00:00.000Z
2028-02-29T10:00:00.000Z
```

## Key dates

- 11 June 2026: Chapter IV provisions apply.
- 11 September 2026: Article 14 manufacturer reporting obligations apply.
- 11 December 2027: main provisions apply; Article 24 steward duties apply, subject to their scope.

## Official sources

Reviewed 13 December 2026. Consult the current consolidated legislation and applicable implementing/delegated acts, standards and official guidance.

- [Regulation (EU) 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng)
- [European Commission CRA summary](https://digital-strategy.ec.europa.eu/en/policies/cra-summary)
- [European Commission reporting guidance](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)
- [European Commission CRA hub](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act)

## Contributing

Propose changes with precise legal references, dated sources, reproducible tests and explanations of the affected operator or product categories. Do not include real confidential incident or vulnerability information. This AI-assisted prototype needs independent technical and regulatory review before use for consequential decisions.

MIT license. No EU affiliation or endorsement implied.

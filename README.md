# Mexico drug enforcement data

Working draft, November 2026. Site: https://pcobosalcala.github.io/mexico-drug-enforcement/

Pages, in the order of the tabs:

- **What data exists** (`index.html`, home page). The data we hold for each stage of enforcement (drugs seized, precursors, labs, arrests, eradication, incineration, airstrips) by agency. A row name opens its dashboard; a cell shows the sources behind it, their years, detail, caveats and website.
- **Seizures**, three sub-tabs. *By source* (`seizures.html`): every source, one line per agency or the versions of one agency's records. *Long trend* (`seizures_long.html`): one chart per agency (national total, FGR, army, navy, Federal Police then Guardia Nacional, state police), each reconstructed over the longest period possible from all the versions of its records, colored by the source of each year; a version fills missing years only if it agrees within 25 percent (median gap) with the line already built. *Findings* (`seizures_findings.html`): five findings read across the sources.
- **Precursors** (`precursors.html`). Precursor chemicals the army (SEDENA) and the federal prosecutors (FGR) seized each year, grouped by the drug each chemical is used to make.
- **Labs** (`labs.html`). Clandestine drug labs each agency says it found each year.
- **Arrests** (`arrests.html`). Five steps after a drug arrest (caught, handed to a prosecutor, case file, prison, judged), each counted by a different office; seven units, never added.
- **Eradication, incineration, airstrips** (`eradication.html`, `incineration.html`, `airstrips.html`), under one tab.

## Data

The data files are not published yet. The pages read them from `data/` to draw the charts.

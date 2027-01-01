# ftdnastat — FTDNA and YFull haplogroups by country, people and branch

**Statistics of the public Y-DNA and mtDNA trees of FamilyTreeDNA and YFull: which countries and peoples the testers on each branch come from, how old the branch is, where the ancestors of geographic project members lived, and what ancient DNA shows.**

🌐 Language / Язык: **English** | [Русский](README.ru.md)

[![Pages build](https://github.com/ftdnastat/ftdnastat.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/ftdnastat/ftdnastat.github.io/actions/workflows/pages/pages-build-deployment)
[![Site version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fftdnastat.github.io%2Fversion.json&query=%24.version&label=build&color=blueviolet)](https://ftdnastat.github.io/)
[![Last commit](https://img.shields.io/github/last-commit/ftdnastat/ftdnastat.github.io?label=updated)](https://github.com/ftdnastat/ftdnastat.github.io/commits)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fftdnastat.github.io%2F&label=site)](https://ftdnastat.github.io/)
[![License: MIT](https://img.shields.io/github/license/ftdnastat/ftdnastat.github.io)](LICENSE)

### 🔗 Open: **[ftdnastat.github.io](https://ftdnastat.github.io/)**

About 15,000 static pages in English and Russian; the site updates itself when a source publishes a new version.

![ftdnastat](assets/og/og-en.png)

## What is on the site

### 🗺 Countries and regions
296 countries and regions, including the republics of Russia and sub-regions such as Catalonia or Sicily. Country and region pages show the available Y-DNA and mtDNA trees, with cumulative branch shares and ages. Where data are available, they also show comparisons with YFull and FTDNA project maps, findings, and new kits and samples for the month.

![Dagestan](assets/og/c-russia-dagestan-en.png)

### 🧬 Branch pages
As of 26 December 2026, the site has pages for 4,385 Y-DNA branches and 1,192 mtDNA branches. A branch page shows:
- the countries and peoples where it is most common, and a map of its share by country;
- where project members’ ancestors lived. We first find the part of the world with the most votes for the branch after accounting for relatives. We then adjust for testing rates. We find the radius that covers at least 68% of the [weighted votes](https://ftdnastat.github.io/en/about/how/#geo-projects) in that part of the world and round it to the nearest kilometre.
- the age of the common ancestor by FamilyTreeDNA Discover, YFull and TheYtree;
- its sub-branches as a tree and a curve of how the branch grew over time;
- the Discover migration path and ancient samples from excavations.

![J-Z1842](assets/og/clade-j-z1842-en.png)

### 👥 Peoples and regions

The [Peoples section](https://ftdnastat.github.io/en/ethnic/) lists 169 groups by the native language each YFull participant reported. You can compare 343 YFull regions. Of these, 338 have their own pages. Five appear in the YFull sections of FTDNA country or region pages.

The [Tabasaran](https://ftdnastat.github.io/en/ethnic/tab/), [Udi](https://ftdnastat.github.io/en/ethnic/udi/) and [Orstkhoy](https://ftdnastat.github.io/en/ethnic/orstkhoy/) pages use FTDNA projects. We keep the two sources separate. The [Dargin page](https://ftdnastat.github.io/en/ethnic/dar/) shows how many participants reported Dargwa and how many reported Kaitag.

For paternal migration maps, we use the FTDNA project if it has more samples with a known Y-DNA branch than the YFull group. A tie goes to YFull. The [Tabasaran map](https://ftdnastat.github.io/en/ethnic/tab/#ymap) uses branch frequencies from TabasaranDNA. Routes follow the FamilyTreeDNA Discover model.

The [US map](https://ftdnastat.github.io/en/c/united-states/#ymap) opens with common branches. The [Distinctive view](https://ftdnastat.github.io/en/c/united-states/?set-route=signature#ymap) shows branches whose share in the sample is at least three times their worldwide share. The same options apply to other countries and regions.

### 🏺 Ancient DNA and archaeological cultures
Ancient samples by country and epoch, about 600 culture pages, a comparison of two to four cultures by Y-DNA and mtDNA branches, and chains of cultures succeeding one another that show whether the people changed along with them.

![Carpathian Basin](assets/og/paleo-carpathian-en.png)

### 🔎 Findings, comparison, changes
- **Findings** are recomputed on every build: signature branches of a region, similar countries, young widespread and old concentrated branches, disagreements between FTDNA and YFull.
- [Compare samples](https://ftdnastat.github.io/en/compare/) by haplogroup frequency on a scale of 0 to 100. See which branches account for the largest differences between two samples or plot the nearest neighbours for three or more samples. [How we calculate the score](https://ftdnastat.github.io/en/about/how/#comparison).
- Use the [map](https://ftdnastat.github.io/en/map/#v=overview) to compare sub-branches, find shared lines, explore ancient samples and see where the balance between two branches changes. Zoom in, choose layers and copy the link. A PNG export includes the current view, the sample title, the site address and the date.
- **Changes**: what appeared in the FTDNA trees each week and in YFull each month, new kits and samples of the month by country and branch. The [geographic project comparison](https://ftdnastat.github.io/en/changes/#geo-projects) shows how many participants appeared on or disappeared from the maps between snapshots.

## Data and limitations

- These are FamilyTreeDNA and YFull customers, not a population census: the country is the self-reported origin of the earliest known ancestor on the line, the people in YFull is the native language given. The US, Britain and Scandinavia are over-represented.
- Kits without a country are left out of country shares.
- Nested branches are never shown side by side: tree rows are cumulative, and a kit whose test did not go below a node is marked with an asterisk (`J-M172*`).
- Geographic project members chose whether to join and which ancestral place to give: the project maps show the sample, not the population.
- "Italy (Aosta Valley)" is shown as Orstkhoy, a people close to the Chechens and Ingush who report that region; sub-regions such as "Russia (Republic of Dagestan)" are separate from their country.

How the site gets its data, updates itself and computes shares, ages and findings: **[How ftdnastat works](https://ftdnastat.github.io/en/about/how/)**.

## Sources

- FamilyTreeDNA [Y-DNA Haplotree](https://www.familytreedna.com/public/y-dna-haplotree/) and [mtDNA Haplotree](https://www.familytreedna.com/public/mt-dna-haplotree/), and the public member maps of FamilyTreeDNA geographic projects.
- [FamilyTreeDNA Discover](https://discover.familytreedna.com/): branch ages, ancient samples, migration paths and the Mitotree.
- The public [YFull](https://www.yfull.com/tree/) Y-DNA and mtDNA trees.
- [TheYtree](https://www.theytree.com/), a third age estimate for Y-DNA branches.

## Sister project: ypredictor

[ypredictor.github.io](https://ypredictor.github.io/?lang=en) predicts a Y-tree branch from FTDNA STR markers and lists the closest matches. The two sites link to each other: the predictor opens a country page here, and country and branch pages here open the predictor and the branch's interactive tree.

Corrections of country and people names and ideas for new findings are welcome in the issues.

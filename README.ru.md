# ftdnastat — гаплогруппы FTDNA и YFull по странам, народам и веткам

**Статистика публичных деревьев Y-ДНК и мтДНК FamilyTreeDNA и YFull: из каких стран и народов люди на каждой ветке, сколько ветке лет, где жили предки участников гео-проектов и что показывает древняя ДНК.**

🌐 Language / Язык: [English](README.md) | **Русский**

[![Pages build](https://github.com/ftdnastat/ftdnastat.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/ftdnastat/ftdnastat.github.io/actions/workflows/pages/pages-build-deployment)
[![Site version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fftdnastat.github.io%2Fversion.json&query=%24.version&label=build&color=blueviolet)](https://ftdnastat.github.io/)
[![Last commit](https://img.shields.io/github/last-commit/ftdnastat/ftdnastat.github.io?label=updated)](https://github.com/ftdnastat/ftdnastat.github.io/commits)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fftdnastat.github.io%2F&label=site)](https://ftdnastat.github.io/)
[![License: MIT](https://img.shields.io/github/license/ftdnastat/ftdnastat.github.io)](LICENSE)

### 🔗 Открыть: **[ftdnastat.github.io](https://ftdnastat.github.io/ru/)**

Около 15 тысяч статических страниц на русском и английском; сайт обновляется сам, когда у источников выходит новая версия.

![ftdnastat](assets/og/og-ru.png)

## Что на сайте

### 🗺 Страны и регионы
296 стран и регионов, включая республики России и субрегионы вроде Каталонии или Сицилии. На страницах стран и регионов показаны доступные деревья Y-ДНК и мтДНК с накопительными долями и возрастами веток. Где хватает данных, есть сравнения с YFull и картами геопроектов FTDNA, находки и новые образцы за месяц.

![Дагестан](assets/og/c-russia-dagestan-ru.png)

### 🧬 Страницы веток
По данным на 7 декабря 2026 года, свои страницы есть у 4 369 веток Y-ДНК и 1 187 веток мтДНК. На странице ветки:
- страны и народы, где она чаще всего встречается, и карта долей по странам;
- где жили предки участников гео-проектов с этой веткой, центр ветки и круг, в котором живёт 68 % её носителей;
- возраст общего предка по FamilyTreeDNA Discover, YFull и TheYtree;
- подветки деревом и кривая того, как ветка разрасталась со временем;
- путь миграции по Discover и древние образцы из раскопок.

![J-Z1842](assets/og/clade-j-z1842-ru.png)

### 👥 Народы и регионы по YFull
169 народов по родному языку из анкет YFull и 334 региона: состав ветвей, похожие соседи, общие молодые ветви через границу, сочетания отцовских и материнских линий.

### 🏺 Древняя ДНК и археологические культуры
Древние образцы по странам и эпохам, около 600 страниц культур, сравнение двух–четырёх культур по веткам Y-ДНК и мтДНК и цепочки, где одна культура сменяет другую, — видно, сменились ли вместе с ней сами люди.

![Карпатская котловина](assets/og/paleo-carpathian-ru.png)

### 🔎 Находки, сравнение, динамика
- **Находки** пересчитываются при каждой сборке: характерные ветки региона, похожие страны, молодые широкие и древние сосредоточенные ветки, расхождения FTDNA и YFull.
- **Сравнение** стран и народов по дереву ветвей.
- **Динамика**: что появилось в деревьях FTDNA за неделю и в YFull за месяц, новые образцы FTDNA и YFull за месяц по странам и веткам. В [сравнении геопроектов](https://ftdnastat.github.io/ru/changes/#geo-projects) видно, сколько участников появилось на картах и сколько исчезло между снимками.

## Данные и ограничения

- Это клиенты FamilyTreeDNA и YFull, а не перепись населения: страна — самозаявленное происхождение самого дальнего предка по линии, народ в YFull — указанный родной язык. США, Британия и Скандинавия представлены избыточно.
- Образцы без указанной страны в долях стран не участвуют.
- Вложенные ветки не показываются как соседи: строки дерева накопительные, а образец, чей тест не дошёл глубже узла, помечен звёздочкой (`J-M172*`).
- Участники гео-проектов сами решали, вступать ли и какое место предка указать: карты проектов показывают выборку, а не население.
- «Italy (Aosta Valley)» показана как орстхой — народ, близкий чеченцам и ингушам, который указывает этот регион; субрегионы вроде «Russia (Republic of Dagestan)» отделены от страны.

Как сайт получает данные, обновляется и считает доли, возрасты и находки: **[Как устроен ftdnastat](https://ftdnastat.github.io/ru/about/how/)**.

## Источники

- [Y-DNA Haplotree](https://www.familytreedna.com/public/y-dna-haplotree/) и [mtDNA Haplotree](https://www.familytreedna.com/public/mt-dna-haplotree/) FamilyTreeDNA и публичные карты участников гео-проектов FamilyTreeDNA.
- [FamilyTreeDNA Discover](https://discover.familytreedna.com/): возрасты веток, древние образцы, пути миграции и дерево Mitotree.
- Публичные деревья [YFull](https://www.yfull.com/tree/) Y-ДНК и мтДНК.
- [TheYtree](https://www.theytree.com/) — третья оценка возраста ветвей Y-ДНК.

## Родственный проект: ypredictor

[ypredictor.github.io](https://ypredictor.github.io/?lang=ru) предсказывает ветвь Y-дерева по STR-маркерам FTDNA и показывает ближайших совпаденцев. Сайты ссылаются друг на друга: из предиктора открывается страница страны, а со страниц стран и веток — предиктор и интерактивное дерево ветки.

Поправки к названиям стран и народов и идеи новых находок ждём в issues.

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
На 26 декабря 2026 года свои страницы есть у 4 385 веток Y-ДНК и 1 192 веток мтДНК. На странице ветки:
- страны и народы, где она чаще всего встречается, и карта долей по странам;
- где жили предки участников проектов FTDNA. Сначала находим часть света, где у ветки больше всего голосов с учётом родства. Затем учитываем частоту тестирования. Находим радиус круга, в который попадает не менее 68 % голосов [с учётом их веса](https://ftdnastat.github.io/ru/about/how/#geo-projects) в этой части света. Радиус округляем до километра.
- возраст общего предка по FamilyTreeDNA Discover, YFull и TheYtree;
- подветки деревом и кривая того, как ветка разрасталась со временем;
- путь миграции по Discover и древние образцы из раскопок.

![J-Z1842](assets/og/clade-j-z1842-ru.png)

### 👥 Народы и регионы

В [разделе «Народы»](https://ftdnastat.github.io/ru/ethnic/) мы показываем 169 языковых групп по ответам участников YFull. Для сравнения доступны 343 региона YFull. У 338 есть свои страницы, ещё пять можно найти в разделах YFull на страницах территорий FTDNA.

Для [табасаранцев](https://ftdnastat.github.io/ru/ethnic/tab/), [удин](https://ftdnastat.github.io/ru/ethnic/udi/) и [орстхойцев](https://ftdnastat.github.io/ru/ethnic/orstkhoy/) есть страницы по проектам FTDNA. Числа из двух источников показываем отдельно. На странице [даргинцев](https://ftdnastat.github.io/ru/ethnic/dar/) видно, сколько участников указали даргинский и сколько кайтагский язык.

Для карты путей отцовских линий берём проект FTDNA, если в нём больше образцов с известной Y-веткой, чем в выборке YFull. При равенстве выбираем YFull. На [карте табасаранцев](https://ftdnastat.github.io/ru/ethnic/tab/#ymap) доли посчитаны по проекту TabasaranDNA. Пути веток показывает модель FamilyTreeDNA Discover.

На [карте США](https://ftdnastat.github.io/ru/c/united-states/#ymap) по умолчанию видны частые ветки. В режиме [«Характерные»](https://ftdnastat.github.io/ru/c/united-states/?set-route=signature#ymap) показаны ветки, доля которых в выборке как минимум втрое выше мировой. Линию и режим можно выбрать на картах стран и регионов.

### 🏺 Древняя ДНК и археологические культуры
Древние образцы по странам и эпохам, около 600 страниц культур, сравнение двух–четырёх культур по веткам Y-ДНК и мтДНК и цепочки, где одна культура сменяет другую, — видно, сменились ли вместе с ней сами люди.

![Карпатская котловина](assets/og/paleo-carpathian-ru.png)

### 🔎 Находки, сравнение, динамика
- **Находки** пересчитываются при каждой сборке: характерные ветки региона, похожие страны, молодые широкие и древние сосредоточенные ветки, расхождения FTDNA и YFull.
- [Сравнение](https://ftdnastat.github.io/ru/compare/) показывает сходство частот гаплогрупп в баллах из 100. Для пары можно увидеть, какие ветки сильнее всего влияют на разницу. Для трёх и более выборок есть диаграмма с ближайшими соседями. [Как считали](https://ftdnastat.github.io/ru/about/how/#comparison).
- На [карте](https://ftdnastat.github.io/ru/map/#v=overview) можно сравнить подветки, найти общие линии, посмотреть древние образцы и проследить, как меняется соотношение двух веток. Приблизьте нужное место, выберите слои и скопируйте ссылку. В PNG попадут видимая часть карты, название выборки, адрес и дата.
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

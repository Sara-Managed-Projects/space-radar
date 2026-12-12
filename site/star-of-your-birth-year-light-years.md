# Which Star’s Light Left It the Year You Were Born?

> A light-year is also a year. Type a birthday into Space Radar and it finds the named star whose light set off towards you when you were born, and says plainly how sure that is.

By Space Radar. Published 2026-12-01. Category: Stars & Galaxies. Tags: light-year, parallax, birthday star, Gaia, Hipparcos, star distances. 8 min read.
Canonical: http://127.0.0.1:8177/star-of-your-birth-year-light-years/

The star whose light left it the year you were born is the one as many light-years away as you are years old. Light crosses one light-year in one year, so the light from that star reaching your eyes tonight set off about when you did. Space Radar now finds it for you. For someone born on 2 July 1986 it is β Trianguli Australis, a yellow-white giant 40.4 light-years away in the southern sky: the light it sends tonight left it, give or take three months, in the summer of 1986.

That “give or take” is the honest part, and the panel says it with every answer. A distance in space is a measurement with an error, and an error of a fraction of a light-year is an error of months on your birthday. This article is about both: the nice idea, and how sure it can be.

## A light-year is a year

The International Astronomical Union defines the light-year as the distance light travels in a Julian year of 365.25 days, a little under 9.5 trillion kilometres. The panel counts your age in the same Julian years, from noon on your birthday to the moment you open it, so the two numbers are in one unit and can be compared directly.

To try it, search the map for **birthday** or **my star**. Type a birthday, and if you like a town for that night’s sky, then press **Find my star**. A year on its own works too: the link `#born=1996` takes the middle of the year, 2 July, and the card says “about when you were born in 1996”.

## How the star is chosen

The panel looks through the 3 390 named stars the map draws, from the HYG catalogue, and keeps those whose distance is within half a light-year of your age. Then it sorts them by four rules, in order:

1. **A star whose own error band holds your age comes first.** Its light may truly have left on your birthday.
2. **A name a person says beats a catalogue number.** A star called Tau Ceti would win over one known only as “HIP” and a number.
3. **Then the brightest**, because you might want to go outside and find it.
4. **If nothing is within half a light-year**, the star nearest your age in distance.

For 2 July 1986 the winner is β TrA, magnitude 2.83, spectral type F2 III. It has no popular name, so the panel uses its Bayer letter. It also sits at a declination of 63 degrees south, so it never rises anywhere north of about 26 degrees north: not from Europe, nor from most of the United States. The panel’s **Fly to the star** button takes you to it in 3D anyway.

![Space Radar’s star map in 3D with β TrA selected: its card on the left says 40.4 light-years away, magnitude 2.83, spectral type F2III, yellow-white giant, and the star is labelled in the middle of a field of coloured points](/media/star-of-your-birth-year-light-years/beta-tra-in-3d.jpg)
*β TrA in the 3D map, from the link #at=hip-77952: 40.4 light-years from the Sun, magnitude 2.83, a yellow-white giant.*

## The honest maths: why an error becomes months

Star distances come from parallax: the small shift in a star’s position as the Earth goes round the Sun. Measured in milliarcseconds (thousandths of a second of arc), it turns into a distance with one division: **distance in light-years = 3 261.56 ÷ parallax**. A star 40.4 light-years away shows a parallax of about 80.8 milliarcseconds.

The star file the map ships has no error column for most stars, so for 3 383 of the 3 390 named stars the panel models one. It takes half a milliarcsecond, the typical precision of the new Hipparcos reduction published by Floor van Leeuwen in 2007, and the panel says “modelled” when it does. For β TrA that gives 80.8 ± 0.5 milliarcseconds, a distance between 40.12 and 40.62 light-years, and so a departure between April and October 1986.

The error grows with the square of the distance. A star twice as far away has half the parallax, so the same half-milliarcsecond is twice as large a share of it, and that share is taken of a distance twice as big. For someone born in 1946 the star is Alsephina, Delta Velorum, 80.55 light-years away. Its band runs from 79.57 to 81.56 light-years: the light left it between May 1945 and May 1947, a year either way.

- **± 3 months** β TrA, 40.4 light-years: modelled from Hipparcos’s precision
- **± 1 year** Alsephina, 80.6 light-years: the same model, twice the distance
- **under half a day** Wolf 359, 7.86 light-years: Gaia DR3’s own parallax and error

A few near stars do better, because the map carries their Gaia DR3 parallaxes with their own errors. Wolf 359’s is 415.1794 ± 0.0684 milliarcseconds, which pins its distance to about a thousandth of a light-year: less than half a day of light travel. Six named stars carry a Gaia value like that, and Betelgeuse carries the published range of its distance, 408 to 548 light-years, instead.

## “When you were born”, or only the nearest

The card says “when you were born” only when your birthday falls inside the chosen star’s band. When it does not, it says so plainly: no named star is exactly as far as you are old, and this is the nearest. We ran a birthday every week from 1926 to 2021 through the panel’s own code, and about one in four got the plainer wording.

Oddly, it is the young who get it most. Of the birth years from 2002 to 2022, 16 of 21 got “the nearest”, against 1 of 51 for those born before 1977. Near the Sun the named stars are few and their distances are known very tightly, so a star’s band is only days or weeks wide and rarely catches your birthday. Far away the stars are many and the bands are wide.

## Too young for a star

The nearest star, Proxima Centauri, is 4.25 light-years away by its Gaia DR3 parallax of 768.0665 ± 0.0499 milliarcseconds. Below about three and three-quarter years old no star is close enough, and the card turns round: the light that left Proxima on your birthday is still crossing the gap, and the card gives the month it arrives. For a child born on 25 January 2024 that is April 2028.

![The panel for a birthday in January 2024: the card is headed “Your star’s light is on its way” and names Proxima Centauri, 4.3 light-years away in Centaurus, with the light arriving in April 2028](/media/star-of-your-birth-year-light-years/proxima-on-its-way.jpg)
*For a birthday in January 2024, the card says the light that left Proxima Centauri that day arrives in April 2028. The error here is Gaia’s own.*

## The sky on that day

Under the star the panel describes the sky on your birthday, worked out on your device by the Astronomy Engine library: the Moon’s phase and how much of it was lit, and the bright planets. With a town from the map’s list, it takes the end of dusk there, when the Sun is 12 degrees down, and lists the planets at least 5 degrees up. Without a town, it takes 9 pm on your own clock and lists the planets at least 20 degrees from the Sun in the evening sky. For 2 July 1986 it said: a waning crescent Moon, 17 per cent lit, with Mercury, Venus and Saturn in the evening sky.

**See that night** stands you on the ground at that evening, with the stars where they were. A year without a day has no Moon phase, so the card leaves the sky out.

**Fly there in the 3D map:** [The star of 1986](https://www.spaceradar.ai/#born=1986). An example year. Type your own birthday in the panel; it stays on your device.

## A card to keep

The answer is drawn as a card in three shapes: **Wide** (1 200 × 630 pixels, the size of a link preview), **Square** (1 080 × 1 080) and **Story** (1 080 × 1 920). Each has a small map of the sky 22 degrees round the star, with the figure of its constellation, and the star in an orange ring. **Download** saves it as a PNG, **Share** sends the picture and its link where your device allows it, and **Copy link** gives a link that opens the same card again.

![The Story card, cropped: a dark circle of stars with the triangle of Triangulum Australe and β TrA ringed in orange, then the star’s name, its distance of 40.4 light-years, the light leaving in July 1986 and the sky on 2 July 1986](/media/star-of-your-birth-year-light-years/card-story-beta-tra.jpg)
*The top of the Story card for 2 July 1986. The circle is the sky round the star; the triangle is Triangulum Australe.*

## What it keeps: nothing

The birthday is the most personal thing you type into Space Radar, so the panel was built to keep none of it. The date stays in the page, and in the link’s hash (`#born=1986-07-02`, or just the year) only if you share it; a browser never sends the part after the # to a server. The town never goes into the link. The card is drawn on your device and leaves it only when you press Share or Download. If you have said yes to analytics, the one thing counted is that a birthday card was shared, never the date.

> **How this article was checked.** Every star, distance and band here was worked out by running the panel’s own code (`site/js/ui/yourstar.js`) on the map’s star file on 25 November 2026, for example birthdays only. The pictures are from the live site with the example date 2 July 1986, and from the feature’s pull request for the 2024 example.

**Fly there in the 3D map:** [Fly to β Trianguli Australis](https://www.spaceradar.ai/#at=hip-77952). The star of 1986, 40.4 light-years away, in the 3D map.

## Questions people ask

### Which star is as many light-years away as I am old?

It depends on your birthday, which is why Space Radar works it out. For someone born on 2 July 1986 and looking on 1 December 2026 it is β Trianguli Australis, 40.4 light-years away; for 1946 it is Alsephina (Delta Velorum), 80.6 light-years away. Search the map for “birthday” or “my star” and type your date.

### How accurate is the star of my birth year?

As accurate as the star’s distance. A star 40 light-years away is known to about a quarter of a light-year in the map’s model, so the light’s departure is known to about three months either way. At 80 light-years the same measuring error grows to about a year. The panel prints the band for every answer, and says “when you were born” only when your birthday is inside it.

### Does Space Radar store my birthday?

No. The date stays in the page and in the link’s hash (#born=), which a browser never sends to a server. The town you type for that night’s sky never goes into the link at all, and the card is drawn on your device. Nothing is saved.

### What if I am younger than four?

No star is that close. The nearest, Proxima Centauri, is 4.25 light-years away, so below about three and three-quarter years the panel says the light that left Proxima on your birthday is still on its way, and gives the month it arrives.

## Sources

1. [Measuring the Universe: the IAU and astronomical units](https://www.iau.org/public/themes/measuring/)
2. [HYG star database, v4.4](https://codeberg.org/astronexus/hyg)
3. [van Leeuwen 2007, Validation of the new Hipparcos reduction](https://doi.org/10.1051/0004-6361:20078357)
4. [Gaia Data Release 3](https://www.cosmos.esa.int/web/gaia/dr3)
5. [Astronomy Engine](https://github.com/cosinekitty/astronomy)
6. [site/js/ui/yourstar.js](https://github.com/Sara-Managed-Projects/space-radar/blob/main/site/js/ui/yourstar.js)

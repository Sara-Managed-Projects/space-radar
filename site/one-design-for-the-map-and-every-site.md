# One Design for the Space Radar Map and Every Site: Bigger Targets, Clearer Choices

> Every button, choice and panel on the 3D map now comes from one small set of controls, the same set the journal, games, models and video sites use. Here is what changed for you: targets a finger can hit, a focus ring you can see, motion that stays still when you ask, and one orange button that tells you what to do next.

By Space Radar. Published 2026-11-23. Category: How It's Built. Tags: Space Radar, design, accessibility, 3D map, open source. 6 min read.
Canonical: http://127.0.0.1:8177/one-design-for-the-map-and-every-site/

The Space Radar map and its four sites, the journal, games, models and video, now share one design. Every button, choice, menu, slider, close button and panel comes from one small set of controls, so they look and behave the same wherever you meet them. On a phone every control is big enough for a finger, on a keyboard you can always see where you are, with reduced motion turned on nothing slides, and on every view one orange button shows the main thing to do.

It was overdue. The map grew one feature at a time, and each feature brought its own buttons. By November it had about fourteen different button looks, four menus that a phone showed unstyled, eleven different ways to close a panel, and little orange corner brackets to mark what was selected. Each was fine on its own. Together they made you learn the app again in every panel.

![The Record panel before the change: the browser’s own radio buttons with orange marks, a plain rectangular menu for the length, a square checkbox and a rectangular orange Start recording button](/media/one-design-for-the-map-and-every-site/record-before.jpg)
*Before: the browser’s own radios, a plain menu and no section labels.*

![The same Record panel after the change: section labels in small capitals, drawn round radios with a blue selected mark, a rounded menu with a chevron, and a pill-shaped orange Start recording button](/media/one-design-for-the-map-and-every-site/record-after.jpg)
*After: the same panel in the shared set.*

## Easy to hit with a finger

On a touch screen every control is at least 44 pixels tall, the size accessibility guidelines recommend for a fingertip. The regular buttons grow from 40 to 44. The small ones, and the round close button, keep their look but get an invisible hit area of 44 pixels round them, so a tap just beside the cross still closes the panel. Menus use 16-pixel text on touch, so an iPhone does not zoom the page when you open one. Sliders are 44 pixels tall on touch and still let the panel scroll.

## Easy to follow with a keyboard

Every control draws the same 2-pixel blue ring when it has the keyboard’s focus, so you can always see where Tab has taken you. What is selected is now read from the same attribute a screen reader is told, pressed, checked or selected, so what is drawn on screen and what is spoken cannot disagree. Radios and checkboxes are the browser’s own inputs, drawn over: the keyboard and the screen reader work on them as they do everywhere else.

## One orange button

Orange now means one thing: the main action of what you are looking at. Start recording in the Record panel, Fly to it on an object’s card, Subscribe in the email form. There is one per view, never two. Blue means links, the focus ring and whatever is selected, and everything else is a quiet grey pill. The orange corner brackets are gone; a selected choice wears the same blue wash everywhere.

![The Moon’s card in Space Radar beside the grey lunar globe: three large numbers for distance, speed and day length, a row of four action tiles with Fly to it in orange and See it, Postcard and Share in grey, and rows below for when you can see it and how we know](/media/one-design-for-the-map-and-every-site/card-actions.jpg)
*The Moon’s card: Fly to it is the one orange action; the rest are quiet.*

![The What to show panel on the right of the map, listing layers such as stars, planets around other stars, nebulae and black holes, each with a blue ticked checkbox and a count, under a search field](/media/one-design-for-the-map-and-every-site/what-to-show.jpg)
*What to show: drawn checkboxes and the same rows as every other list.*

## Calm when you ask for calm

If your system asks for reduced motion, nothing in the control set transitions. The rule elsewhere is that nothing loops, bounces or glows, with two exceptions, and both stay still under reduced motion: the Games button and the Buy Me a Coffee cup.

Games used to sit in the head of the side panel, where its wordmark wrapped onto two lines. It is now an icon on the tool rail at the right of the map, with a soft blue glow that breathes once every 3.6 seconds and pauses whenever the rail is out of sight. On a phone, Games is a row of the More menu.

## The same on every site

The set is one stylesheet. The map uses it, and the kit that builds the journal, [games.spaceradar.ai](https://games.spaceradar.ai/), [models.spaceradar.ai](https://models.spaceradar.ai/) and [video.spaceradar.ai](https://video.spaceradar.ai/) carries the same file, byte for byte. A search box, a filter pill or a Subscribe button is the same thing on all of them, in the same dark look, with the same type. If you learn it once, you know it everywhere.

![The home page of the Space Radar journal: the headline “What is above us, and how we know.” in white and blue, an introduction, a blue Open the 3D map pill and a quiet Read the latest link](/media/one-design-for-the-map-and-every-site/journal-kit.jpg)
*The journal, where the look started. The map’s controls now come from the same set.*

![The control set’s specimen page: panels showing the button styles, segmented pills, rounded selects, radios and checkboxes, a slider, a close button, chips and a small Record popover, all on a dark background](/media/one-design-for-the-map-and-every-site/control-set.jpg)
*Every control in the set, in every state, on one specimen page.*

Keeping it that way is the hard part, so it is written down and tested. The project’s tests refuse a menu, radio, checkbox, slider or close button built without the set, and a cross typed as text, and the design principles say that a control the set lacks is added to the set, never beside it. If you build on Space Radar, the [control set](https://github.com/Sara-Managed-Projects/space-radar/blob/main/docs/UI_COMPONENTS.md) is documented with its markup, its rules and before and after pictures.

None of this adds a feature. It makes the features there are easier to find, to reach and to trust. Open any card on the map and try it with your thumb, or with Tab.

**Fly there in the 3D map:** [Open the space station’s card and try the controls](https://www.spaceradar.ai/#at=sat-25544). Free, in your browser, no account.

## Questions people ask

### Is the Space Radar map easy to use on a phone?

Every control on the map grows to at least 44 pixels on a touch screen, the size accessibility guidelines recommend for a finger. Small buttons and close buttons keep their look and get an invisible hit area of that size, and selects use 16 px text on touch so the phone does not zoom in.

### Can I use Space Radar with a keyboard?

The design rules ask for everything to be reachable by keyboard, and every control in the shared set draws the same visible 2 px blue focus ring, so you can always see where you are. Keyboard shortcuts leave text fields alone.

### Does Space Radar respect reduced motion?

Yes. With reduced motion turned on in your system, nothing in the control set transitions, and the two small decorations that move, the glow on the Games button and the coffee cup in the corner, stay still.

### Why is only one button orange?

Orange marks the one main action of whatever you are looking at, such as Start recording or Fly to it. Blue marks links, the focus ring and whatever is selected. Everything else is a quiet grey pill.

### Where did the Games button go?

It moved from the top of the side panel to the tool rail on the right of the map, as an icon with a slow, soft glow. On a phone it is in the More menu.

## Sources

1. [UI components: the control set (docs/UI_COMPONENTS.md)](https://github.com/Sara-Managed-Projects/space-radar/blob/main/docs/UI_COMPONENTS.md)
2. [Design principles (docs/DESIGN_PRINCIPLES.md)](https://github.com/Sara-Managed-Projects/space-radar/blob/main/docs/DESIGN_PRINCIPLES.md)
3. [The control set’s stylesheet (site/css/controls.css)](https://github.com/Sara-Managed-Projects/space-radar/blob/main/site/css/controls.css)
4. [WCAG 2.2: Target Size (Enhanced), success criterion 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
5. [WCAG 2.2: Focus Visible, success criterion 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

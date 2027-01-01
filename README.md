# Sealed product icons

By [Every Last Pack](https://everylastpack.com). **Draft 1. [Tell us what you think](#feedback-wanted).**

Trackers, stores and price guides each have their own way to show a booster box, a bundle or a precon. This is a shared set of icons for sealed trading card products, so collectors see the same picture for the same product wherever they go.

**We're starting with Magic: The Gathering.** Packs, boxes and cases look much the same in every card game, so the basic icons have no game of their own. Draft, set, play and collector boosters are Magic's, and so are Secret Lair drops. Other games can get icons for their own products later, without changing these.

![All 27 icons, with ELP, for Every Last Pack, as the sample set code](preview.png)

- **Free for anything.** No permission or credit needed. See [what free covers](#what-free-covers).
- **Works with MTGJSON.** The Magic icons follow the categories in [MTGJSON's sealed product list](https://github.com/mtgjson/mtg-sealed-content), so there's no new naming scheme to learn.
- **Readable when small.** Each kind has its own shape and color, with room for a set code.

## Feedback wanted

Nothing is final until version 1, including the drawings and the ids. We'd most like to know:

1. Can you tell what each icon is without its label? Which ones confuse you?
2. Which kinds of sealed Magic product are missing?
3. Do the ids make sense next to MTGJSON's categories?
4. If you run a site or app, what would stop you from using these?
5. Do you collect another card game? Tell us which basic icons wouldn't work there.

[Open an issue](../../issues), or email hello@everylastpack.com.

## The icons

<!-- icons: build.mjs writes this table -->
| Id | Name | Use it for | Game |
|---|---|---|---|
| `pack-draft` | Draft pack | One booster pack, draft boosters | Magic |
| `pack-set` | Set pack | One booster pack, set boosters | Magic |
| `pack-play` | Play pack | One booster pack, play boosters | Magic |
| `pack-collector` | Collector pack | One booster pack, collector boosters | Magic |
| `pack` | Pack | One booster pack, any other kind or only one kind | Any |
| `sleeved-pack-draft` | Draft sleeved pack | One booster pack in a cardboard sleeve, draft boosters | Magic |
| `sleeved-pack-set` | Set sleeved pack | One booster pack in a cardboard sleeve, set boosters | Magic |
| `sleeved-pack-play` | Play sleeved pack | One booster pack in a cardboard sleeve, play boosters | Magic |
| `sleeved-pack-collector` | Collector sleeved pack | One booster pack in a cardboard sleeve, collector boosters | Magic |
| `sleeved-pack` | Sleeved pack | One booster pack in a cardboard sleeve, any other kind or only one kind | Any |
| `booster-box-draft` | Draft booster box | A box of booster packs, draft boosters | Magic |
| `booster-box-set` | Set booster box | A box of booster packs, set boosters | Magic |
| `booster-box-play` | Play booster box | A box of booster packs, play boosters | Magic |
| `booster-box-collector` | Collector booster box | A box of booster packs, collector boosters | Magic |
| `booster-box` | Booster box | A box of booster packs, any other kind or only one kind | Any |
| `case-draft` | Draft case | A shipping carton of boxes, draft boosters | Magic |
| `case-set` | Set case | A shipping carton of boxes, set boosters | Magic |
| `case-play` | Play case | A shipping carton of boxes, play boosters | Magic |
| `case-collector` | Collector case | A shipping carton of boxes, collector boosters | Magic |
| `case` | Case | A shipping carton of boxes, any other kind or only one kind | Any |
| `clear-pack` | Clear pack | Cards sealed in clear wrap, such as a theme pack or a promo | Any |
| `precon` | Precon | A ready-made deck | Any |
| `prerelease-kit` | Prerelease kit | The box a player gets at a prerelease | Any |
| `bundle` | Bundle or kit | Packs and extras sold together in one box | Any |
| `tin` | Tin | A metal tin with packs or cards inside | Any |
| `secret-lair` | Secret Lair drop | One or more Secret Lair drops | Magic |
| `other` | Everything else | Any sealed product without an icon of its own | Any |
<!-- /icons -->

## Using them

| File | What it's for |
|---|---|
| `svg/` | Each icon as an SVG, sharp at any size |
| `png/` | Each icon as a 512-pixel picture with a clear background |
| `icons.json` | Every icon's id, name, meaning, main color and drawing, and where a set code goes |
| `icons.js` | Puts a set code on an icon, and picks the right icon for a Magic product |

```js
import { drawIcon, iconForMtgjson } from './icons.js';
const set = await (await fetch('icons.json')).json();

drawIcon(set, 'pack-draft', 'ELP');   // the SVG, as text
iconForMtgjson(set, { category: 'BOOSTER_BOX', subtype: 'COLLECTOR', name: 'Bloomburrow Collector Booster Box' });   // 'booster-box-collector'
```

`iconForMtgjson` reads MTGJSON's category, subtype and name. Two things to know:

- That list has no sleeved or clear-sealed packs, so choose `sleeved-pack` and `clear-pack` yourself.
- It marks many older packs `DRAFT` though their sets had only one kind of booster. The plain icon is used unless the name says "Draft Booster".

From version 1, icons may be added, but an id won't be renamed or removed.

## What free covers

The drawings and code here are under [CC0 1.0](LICENSE), which gives up our copyright for good, in this draft too. Copy, change, sell or build on them. They come with no guarantee.

CC0 doesn't cover anything that belongs to others, or the name "Every Last Pack". The icons contain no Wizards of the Coast logos, set symbols or mana symbols. This project isn't made, approved or sponsored by Wizards of the Coast or MTGJSON. Magic: The Gathering and Secret Lair are trademarks of Wizards of the Coast.

## Changing an icon

`icons.json` is the original, and everything else is made from it. After editing it, run `npm install`, then `npm run build`, which redraws `svg/`, `png/`, `preview.png` and the table above.

## Who runs this

This is an open project, started and maintained by [Every Last Pack](https://everylastpack.com), a collection tracker. Every Last Pack's own icons are copied from here, under the same terms everyone else gets.

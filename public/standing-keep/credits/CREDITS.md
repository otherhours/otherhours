# Marshward art credits

The optional isometric reference view in Marshward uses the artwork from **Flare – Empyrean Campaign** by Clint Bellanger and the Flare contributors. Flare lists the campaign art as Creative Commons Attribution–ShareAlike 3.0, with later versions permitted. The artists retain the copyrights in their original work. The Flare-derived artwork in this directory, including the composed board images and adapted sprite sheets, is distributed under CC BY-SA 3.0. [Pinned Flare source](https://github.com/flareteam/flare-game/tree/c641d2ac2801617f6be3e327454de39250d489b9) · [Included license](licenses/Flare-CC-BY-SA-3.0.txt) · [Upstream credits](licenses/Flare-credits.txt) · [Per-file contributor credits](https://github.com/flareteam/flare-game/wiki/Credits)

| Marshward asset | Flare source within the pinned revision | Adaptations |
| --- | --- | --- |
| Bramble Bend and The Twin Gates, `fields/bramble.webp` and `fields/gates.webp` | `mods/fantasycore/images/tilesets/tileset_grassland.png` and `mods/empyrean_campaign/images/tilesets/tileset_ruins.png` | New compositions from ground diamonds and scenery sprites. Painted stream, bridge, paths, two standards and lanterns. New foliage groupings, directional shadows and color grades. |
| Placement stone, `fields/pad.png` | Ruins atlas tile 380 | Isolated, with warm stone highlights and a contour treatment. |
| Arc Spire, `towers/arc.png` | Ruins atlas tile 293 | Recolored the portal focus and treated the silhouette and stone values. |
| Raider and runner, `actors/raider.webp` and `actors/runner.webp` | `mods/fantasycore/images/enemies/skeleton.png` and `goblin.png` | Repacked the eight-direction walking and falling animations on fixed foot pivots, scaled and outlined the figures and graded the highlights. |
| Warden and Hollow King, `actors/warden.webp` and `actors/king.webp` | `mods/empyrean_campaign/images/enemies/skeleton_knight_boss.png` and `skeleton_mage_high_boss.png` | Same animation and palette treatment. VWolfdog contributed the skeletal knight under CC BY 3.0. Misha contributed the skeleton sword concept under CC BY 3.0. |
| Patch, wire, charge and nova, `cards/*.png` | `mods/fantasycore/images/icons/icons.png` | Selected four symbols, isolated their silhouettes, and colored them by card family. |

The grassland source credits identify Clint Bellanger, Lamoot, Blender Foundation, Lattice, p0ss, Zuendholz, Bart K., Sindwiller and Yughues among the model and texture contributors. The original attribution file preserves the individual source links, names and licenses. [Original grassland credits](licenses/Flare-grassland.txt) · [Skeletal Knight by VWolfdog](https://opengameart.org/content/flare-skeleton-mod-skeletal-knight) · [Sword concept by Misha](https://opengameart.org/content/bastardsword001-concept)

**Mire Spire** is an original AI-generated illustration created for Marshward. Its transparent tower portrait is in `towers/mire.png`. The baker prepares a smaller, color-graded battlefield sprite in `towers/mire-field.webp` from that portrait. It is a separate source from the Flare artwork.

**Spectral Semibold** is the heading face by Production Type. The original font file is distributed under the SIL Open Font License 1.1. [Pinned Google Fonts source](https://github.com/google/fonts/tree/e4acad48be939e92f6fa35a006453db71be1f868/ofl/spectral) · [Included font license](licenses/Spectral-OFL.txt)

## Blackthorn Siege illustrations

The campaign uses original AI-generated ink-and-gouache artwork prepared for Marshward. This includes the Twin Gates abbey, the Arc Spire and Knell Bell, the enemy silhouettes and the seven illustrated tactics in `siege/`. The terrain follows the routes used by the combat simulation. Character silhouettes were separated from transparent production sheets, prepared at game scale, and animated in Godot. The campaign also uses the existing Mire Spire, scarfed raider and painted Bramble Bend below. The bell, healing, shell and rune sound cues are synthesized in Godot.

## Bramble Bend comparison

The overhead blackthorn battlefield and scarfed raider in `study/` are original AI-generated illustrations created for this study. The battlefield was painted to a layout drawn from the siege route. The raider uses a transparent cutout animated in Godot, and the living tower uses the original Mire Spire portrait above. The isometric comparison uses the credited Flare artwork.

## Rebuilding the adapted artwork

The game includes its finished textures. To rebuild the Flare-derived assets, use a separate checkout of the pinned revision, install Pillow and NumPy in a Python environment, and run the following command from the Marshward project directory.

```sh
python tools/bake_flare.py /path/to/flare-game
```

The baker reads the route and build-pad coordinates from `game/fields.gd` and the same screen projection as the renderer from `assets/fields/projection.json`. The Mire Spire illustration is already included and does not require regeneration.

## The Border Marches

The three roadless terrain paintings, six environmental props, gatehouse, muster standard and build foundations under `marches/` are original AI-generated ink-and-gouache illustrations produced for this game. The generator places these along the playable surveys. A Godot shader paints trails from the surveyed road segments and samples original Bramble Bend and abbey artwork for surface detail. The three short camp, victory and defeat cues are original synthesized hammered-string phrases.

## The Standing Keep

The Rime Lantern, Briar Arbalest, Ossuary, Watchfire Beacon and Resonance portraits in `keep/` are original AI-generated ink illustrations prepared for Marshward. The battlefield and workshop use the same illustrations. Godot draws the rank markings, range links and attack effects at runtime and synthesizes the new attack sounds.

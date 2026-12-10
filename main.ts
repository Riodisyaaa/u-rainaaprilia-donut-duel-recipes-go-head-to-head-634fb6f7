import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Classic Yeast-Raised Glazed Ring Donuts (makes 12)

Dough: 500 g bread flour, 60 g caster sugar, 7 g instant yeast, 8 g fine salt, 200 ml whole milk (lukewarm, 38 C), 2 large eggs (100 g), 60 g unsalted butter, softened, 1 tsp vanilla extract. Glaze: 180 g icing sugar, 3 tbsp milk, 1 tsp vanilla, pinch of salt. Oil for frying.

1. Whisk flour, sugar, yeast and salt together. Add milk, eggs and vanilla; mix, then knead 8 minutes until smooth.
2. Knead in the butter a little at a time, 5 minutes more, until elastic and slightly tacky. Cover; rise 60-75 minutes until doubled.
3. Roll the dough 1.5 cm thick on a floured surface. Cut 12 rings with an 8 cm cutter and a 3 cm hole cutter. Rest, covered, 30-40 minutes until puffy.
4. Heat oil to 175 C. Fry 2-3 donuts at a time, 60-75 seconds per side, until deep golden. Drain 5 minutes on a rack.
5. Whisk the glaze until smooth. Dip each warm donut top-side down, let excess drip, and set 10 minutes.`;

mkdirSync("/output", { recursive: true });
// Deterministic: the same fixed recipe text is written on every run.
writeFileSync("/output/entry.txt", RECIPE + "\n", "utf8");

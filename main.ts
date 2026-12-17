import { mkdirSync, writeFileSync } from "node:fs";

const CARD = `MIDNIGHT SOY-BUTTER EGG RICE (1 bowl, 8 min)

Ingredients
- 1.5 cups cooked rice (250 g), cold or fresh
- 2 eggs
- 2 tbsp butter, divided
- 1.5 tbsp soy sauce
- 2 cloves garlic, minced (2 tsp)
- 0.5 tsp chili flakes
- 1 scallion, sliced (optional)

Method
1. Melt 1 tbsp butter in a wide pan over medium-high until foaming.
2. Add garlic and chili flakes; stir 20 sec until fragrant. Do not brown.
3. Add rice, press flat, and leave 2 min to crisp. Stir, press again, 1 min.
4. Push rice aside. Lower heat to medium, add remaining butter and eggs; scramble 45 sec until just set, then fold into rice.
5. Kill the heat. Add soy sauce; toss 10 sec. Top with scallion.

Pro tip: Add soy sauce only off the heat. On the burner it burns bitter and steams the rice soft instead of crisp.
`;

function writeEntry(text: string, outPath = "/output/entry.txt"): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(outPath, text, "utf8");
}

writeEntry(CARD);
console.log(CARD.length);

// Absinthe chapter of J. Fritsch, Nouveau traité de la fabrication des liqueurs (Paris, 1891).
// Every quantity here was checked against the Gallica scan (public/absinthe/scans/s<page>.jpg).
// Do not "fix" a number from an OCR text or a transcription: the scan is the source.
//
// Row format: [Swedish name, English name, French name in the book, amount].
// Amounts use "." for decimals; the build writes "," in the Swedish text.
// QS = "quantité suffisante" (as much as needed).

export const QS = "qs";

export const recipes = [
  {
    id: "ordinaire",
    fr: "Absinthe ordinaire",
    title: { sv: "Vanlig absint", en: "Ordinary absinthe" },
    pages: [394, 395],
    dose: { sv: "100 liter, 60 %", en: "100 litres, 60 %" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört, torkad och rensad", "Grand wormwood, dried and cleaned", "grande absinthe sèche et mondée", "5 kg"],
          ["Fänkålsfrö", "Fennel seed", "fenouil", "3 kg"],
          ["Kvannerot", "Angelica root", "racines d'angélique", "400 g"],
          ["Anis", "Green anise", "anis vert", "3 kg"],
          ["Alkohol", "Alcohol", "alcool", QS],
        ],
        steps: {
          sv: ["Låt allt dra i destillationspannan i 24 timmar.", "Tillsätt vattnet och destillera försiktigt."],
          en: ["Steep everything in the still for 24 hours.", "Add the water and distil carefully."],
        },
      },
      {
        heading: { sv: "Färgning", en: "Colouring" },
        rows: [
          ["Romersk malört", "Roman wormwood", "petite absinthe", "600 g"],
          ["Isop", "Hyssop", "hysope", "600 g"],
          ["Citronmeliss", "Lemon balm", "mélisse", "800 g"],
          ["Pepparmynta, blad", "Peppermint leaves", "menthe poivrée en feuilles", "800 g"],
          ["Lakritsrotpulver", "Liquorice powder", "réglisse en poudre", "30 g"],
        ],
        steps: {
          sv: [
            "Skär den romerska malörten och myntan. Stöt isopen och citronmelissen till pulver i en mortel.",
            "Lägg allt i pannan tillsammans med destillatet. Täta fogarna noga om det behövs.",
            "Värm försiktigt till 50–60 °C. Stäng sedan av värmen eller ångan, så att vätskan inte börjar destillera.",
            "Låt svalna. Sila vätskan genom en tagelsil.",
            "Späd till önskad styrka med den mängd vatten som behövs.",
            "Tillsätt till sist 1 cl rektifierad stjärnanisolja.",
          ],
          en: [
            "Cut the Roman wormwood and the mint. Grind the hyssop and the lemon balm to powder in a mortar.",
            "Put everything in the still with the distillate. Seal the joints carefully if necessary.",
            "Heat gently to 50–60 °C. Then turn off the fire or the steam, so that the liquid does not start to distil.",
            "Let it cool. Strain the liquid through a horsehair sieve.",
            "Reduce to the strength you want with the necessary quantity of water.",
            "At the end, add 1 cl of rectified star anise oil.",
          ],
        },
      },
    ],
  },
  {
    id: "demi-fine",
    fr: "Absinthe demi-fine",
    title: { sv: "Halvfin absint", en: "Half-fine absinthe" },
    pages: [395],
    dose: { sv: "100 liter (boken anger ingen styrka)", en: "100 litres (the book gives no strength)" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört, torkad och rensad", "Grand wormwood, dried and cleaned", "grande absinthe sèche et mondée", "3 kg"],
          ["Romersk malört", "Roman wormwood", "petite absinthe", "1.5 kg"],
          ["Fänkålsfrö", "Fennel seed", "fenouil", "1 kg"],
          ["Anis", "Green anise", "anis vert", "3 kg"],
          ["Stjärnanis", "Star anise", "badiane", "1.25 kg"],
          ["Blommande isop, torkad", "Flowering hyssop, dried", "hysope fleurie sèche", "500 g"],
          ["Citronmeliss, torkad", "Lemon balm, dried", "mélisse citronnée sèche", "500 g"],
          ["Kvannerot", "Angelica root", "racines d'angélique", "400 g"],
          ["Alkohol", "Alcohol", "alcool", QS],
        ],
        steps: {
          sv: ["Låt dra i 24 timmar.", "Tillsätt vattnet och destillera."],
          en: ["Steep for 24 hours.", "Add the water, then distil."],
        },
      },
    ],
    notes: {
      sv: ["Boken anger ingen färgning för detta recept. Romersk malört, isop och citronmeliss ligger redan i destillationen."],
      en: ["The book gives no colouring step for this recipe. The Roman wormwood, hyssop and lemon balm are already in the distillation."],
    },
  },
  {
    id: "fine",
    fr: "Absinthe fine",
    title: { sv: "Fin absint", en: "Fine absinthe" },
    pages: [395, 396],
    dose: { sv: "100 liter, 72 %", en: "100 litres, 72 %" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört, torkad och rensad", "Grand wormwood, dried and cleaned", "grande absinthe sèche et mondée", "3.5 kg"],
          ["Anis", "Green anise", "anis vert", "3.5 kg"],
          ["Fänkålsfrö", "Fennel seed", "fenouil", "3.5 kg"],
          ["Stjärnanis", "Star anise", "badiane", "10 g"],
          ["Alkohol", "Alcohol", "alcool", QS],
        ],
        steps: {
          sv: ["Låt örterna dra i 24 timmar i alkohol som är nedspädd till 80 %.", "Destillera på det sätt som redan är beskrivet."],
          en: ["Steep the herbs for 24 hours in alcohol reduced to 80 %.", "Distil as already described."],
        },
      },
      {
        heading: { sv: "Färgning", en: "Colouring" },
        rows: [
          ["Romersk malört", "Roman wormwood", "petite absinthe", "550 g"],
          ["Isop", "Hyssop", "hysope", "600 g"],
          ["Citronmeliss", "Lemon balm", "mélisse", "800 g"],
        ],
        steps: {
          sv: ["Färga enligt den vanliga metoden."],
          en: ["Colour by the usual method."],
        },
      },
      {
        heading: { sv: "Tillsätt efter färgningen", en: "Add after colouring" },
        rows: [
          ["Stjärnanisolja", "Star anise oil", "essence de badiane", "50 g"],
          ["Guajakhartslösning", "Guaiac resin solution", "dissolution de résine de gaïac", "30 g"],
          ["Lakritsrotpulver", "Liquorice powder", "réglisse pulvérisée", "20 g"],
        ],
      },
    ],
    notes: {
      sv: ["Bara 10 g stjärnanis i destillationen, mot 500 g i varianten nedan. Den skannade sidan säger 10 g."],
      en: ["Only 10 g of star anise in the distillation, against 500 g in the variant below. The scanned page says 10 g."],
    },
  },
  {
    id: "fine-autre",
    fr: "Autre",
    title: { sv: "Fin absint, variant", en: "Fine absinthe, variant" },
    pages: [396],
    dose: { sv: "100 liter, 72 %", en: "100 litres, 72 %" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört", "Grand wormwood", "grande absinthe", "3.75 kg"],
          ["Anis", "Green anise", "anis vert", "3.75 kg"],
          ["Fänkålsfrö", "Fennel seed", "fenouil", "3.75 kg"],
          ["Stjärnanis", "Star anise", "badiane", "500 g"],
          ["Mynta (ört)", "Mint (herb)", "menthe (herbe)", "250 g"],
          ["Kummin från Riga", "Riga caraway", "carvi de Riga", "125 g"],
          ["Alkohol", "Alcohol", "alcool", QS],
        ],
        steps: {
          sv: ["Gör som för fin absint: låt dra 24 timmar i alkohol nedspädd till 80 % och destillera."],
          en: ["Work as for the fine absinthe: steep for 24 hours in alcohol reduced to 80 %, then distil."],
        },
      },
      {
        heading: { sv: "Färgning", en: "Colouring" },
        rows: [
          ["Citronmeliss", "Lemon balm", "mélisse", "700 g"],
          ["Isop", "Hyssop", "hysope", "700 g"],
          ["Romersk malört", "Roman wormwood", "petite absinthe", "500 g"],
        ],
        steps: {
          sv: ["Tillsätt efter färgningen 50 g stjärnanisolja, upplöst i alkohol 95 %."],
          en: ["After colouring, add 50 g of star anise oil dissolved in 95 % alcohol."],
        },
      },
    ],
  },
  {
    id: "extra-fine",
    fr: "Absinthe extra-fine",
    title: { sv: "Extrafin absint", en: "Extra-fine absinthe" },
    pages: [396, 397],
    dose: { sv: "400 liter, 72 %", en: "400 litres, 72 %" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört", "Grand wormwood", "grande absinthe", "15 kg"],
          ["Anis", "Green anise", "anis vert", "12 kg"],
          ["Fänkålsfrö", "Fennel seed", "fenouil", "12 kg"],
          ["Stjärnanis", "Star anise", "badiane", "2 kg"],
          ["Kummin", "Caraway", "carvi", "500 g"],
          ["Kvannerot", "Angelica root", "racines d'angélique", "250 g"],
          ["Alkohol", "Alcohol", "alcool", QS],
        ],
        steps: {
          sv: ["Låt örterna dra i 24 timmar i alkohol som är nedspädd till 80 %.", "Destillera på det sätt som är beskrivet tidigare."],
          en: ["Steep the herbs for 24 hours in alcohol reduced to 80 %.", "Distil as described above."],
        },
      },
      {
        heading: { sv: "Färgning (för 400 liter)", en: "Colouring (for 400 litres)" },
        rows: [
          ["Romersk malört", "Roman wormwood", "petite absinthe", "3.5 kg"],
          ["Isop", "Hyssop", "hysope", "3.5 kg"],
          ["Citronmeliss", "Lemon balm", "mélisse", "3.5 kg"],
          ["Mynta", "Mint", "menthe", "400 g"],
        ],
      },
      {
        heading: { sv: "Tillsätt efter färgningen", en: "Add after colouring" },
        rows: [
          ["Stjärnanisolja", "Star anise oil", "essence de badiane", "150 g"],
          ["Anisolja", "Green anise oil", "essence d'anis vert", "150 g"],
        ],
      },
    ],
    notes: {
      sv: ["För 100 liter: dela alla mängder med 4. Gallicas OCR-text blandar ihop mängderna i detta recept."],
      en: ["For 100 litres, divide every quantity by 4. Gallica's OCR text mixes up the quantities in this recipe."],
    },
  },
  {
    id: "pontarlier",
    fr: "Absinthe suisse de Pontarlier",
    title: { sv: "Absint från Pontarlier", en: "Pontarlier absinthe" },
    pages: [397],
    dose: { sv: "100 liter", en: "100 litres" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört, torkad och rensad", "Grand wormwood, dried and cleaned", "grande absinthe sèche et mondée", "2.5 kg"],
          ["Anis", "Green anise", "anis vert", "5 kg"],
          ["Florentinsk fänkålsfrö", "Florence fennel seed", "fenouil de Florence", "5 kg"],
          ["Alkohol 85 %", "Alcohol, 85 %", "alcool à 85 degrés", "95 l"],
        ],
        steps: {
          sv: [
            "Låt örterna dra i alkoholen i destillationspannan i 24 timmar.",
            "Tillsätt 45 liter vatten precis innan du destillerar.",
            "Destillera ut 95 liter aromdestillat.",
            "Ta undan för- och efterlopp så som det är beskrivet i grundmetoden.",
          ],
          en: [
            "Steep the herbs in the alcohol in the still for 24 hours.",
            "Add 45 litres of water when you are ready to distil.",
            "Distil off 95 litres of flavoured spirit.",
            "Keep the heads and tails apart, as in the basic method.",
          ],
        },
      },
      {
        heading: { sv: "Färgning", en: "Colouring" },
        rows: [
          ["Romersk malört, torkad och rensad", "Roman wormwood, dried and cleaned", "petite absinthe sèche et mondée", "1 kg"],
          ["Isop, torkade blommande toppar", "Hyssop, dried flowering tops", "hysope (sommités sèches et fleuries)", "1 kg"],
          ["Citronmeliss, torkad och rensad", "Lemon balm, dried and cleaned", "mélisse citronnée sèche et mondée", "500 g"],
        ],
        steps: {
          sv: ["Färga enligt den metod som redan är beskriven."],
          en: ["Colour by the method already described."],
        },
      },
    ],
    notes: {
      sv: ["Gallicas OCR-text läser alkoholen som \"05 litres\". Den skannade sidan säger 95 liter."],
      en: ["Gallica's OCR text reads the alcohol as \"05 litres\". The scanned page says 95 litres."],
    },
  },
  {
    id: "montpellier",
    fr: "Absinthe suisse de Montpellier",
    title: { sv: "Absint från Montpellier", en: "Montpellier absinthe" },
    pages: [397],
    dose: { sv: "100 liter", en: "100 litres" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört, torkad", "Grand wormwood, dried", "grande absinthe sèche", "2.5 kg"],
          ["Anis", "Green anise", "anis vert", "5 kg"],
          ["Florentinsk fänkålsfrö", "Florence fennel seed", "fenouil de Florence", "5 kg"],
          ["Korianderfrö", "Coriander seed", "coriandre", "500 g"],
          ["Kvannefrö", "Angelica seed", "semences d'angélique", "400 g"],
          ["Alkohol 85 %", "Alcohol, 85 %", "alcool à 85 degrés", "95 l"],
        ],
        steps: {
          sv: ["Låt dra och destillera som för absint från Pontarlier: 24 timmar, 45 liter vatten, ta ut 95 liter."],
          en: ["Steep and distil as for the Pontarlier absinthe: 24 hours, 45 litres of water, take off 95 litres."],
        },
      },
      {
        heading: { sv: "Färgning", en: "Colouring" },
        rows: [
          ["Romersk malört", "Roman wormwood", "petite absinthe", "1 kg"],
          ["Blommande isop, torkad", "Flowering hyssop, dried", "hysope fleurie et sèche", "750 g"],
          ["Citronmeliss, torkad", "Lemon balm, dried", "mélisse sèche", "750 g"],
        ],
      },
    ],
  },
  {
    id: "fougerolles",
    fr: "Absinthe suisse de Fougerolles",
    title: { sv: "Absint från Fougerolles", en: "Fougerolles absinthe" },
    pages: [398],
    dose: { sv: "100 liter", en: "100 litres" },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Anis", "Green anise", "anis vert", "7.5 kg"],
          ["Florentinsk fänkålsfrö", "Florence fennel seed", "fenouil de Florence", "4 kg"],
          ["Malört, rensad", "Grand wormwood, cleaned", "grande absinthe mondée", "2.75 kg"],
          ["Alkohol", "Alcohol", "alcool", QS],
        ],
        steps: {
          sv: ["Låt dra och destillera enligt den vanliga metoden."],
          en: ["Steep and distil by the usual method."],
        },
      },
      {
        heading: { sv: "Färgning", en: "Colouring" },
        rows: [
          ["Citronmeliss, torkad", "Lemon balm, dried", "mélisse citronnée sèche", "750 g"],
          ["Isop", "Hyssop", "hysope", "600 g"],
          ["Romersk malört", "Roman wormwood", "petite absinthe", "700 g"],
          ["Pepparmynta", "Peppermint", "menthe poivrée", "600 g"],
        ],
      },
    ],
    notes: {
      sv: ["Mest anis av alla recepten i kapitlet."],
      en: ["The most anise of all the recipes in the chapter."],
    },
  },
  {
    id: "blanche",
    fr: "Absinthe suisse blanche",
    title: { sv: "Vit schweizisk absint", en: "White Swiss absinthe" },
    pages: [398],
    dose: { sv: "Ofärgad. Boken anger ingen volym; 96 liter alkohol 85 % ger ungefär 100 liter.", en: "Uncoloured. The book gives no volume; 96 litres of 85 % alcohol gives about 100 litres." },
    parts: [
      {
        heading: { sv: "Destillation", en: "Distillation" },
        rows: [
          ["Malört, rensad", "Grand wormwood, cleaned", "grande absinthe mondée", "2.75 kg"],
          ["Romersk malört", "Roman wormwood", "petite absinthe", "1 kg"],
          ["Blommande isop", "Flowering hyssop", "hysope fleurie", "1 kg"],
          ["Ärenpris", "Speedwell", "véronique", "550 g"],
          ["Génépi (fjällmalört)", "Génépi (alpine wormwood)", "génépi", "550 g"],
          ["Romersk kamomill", "Roman chamomile", "camomille romaine", "225 g"],
          ["Anis", "Green anise", "anis vert", "5 kg"],
          ["Florentinsk fänkålsfrö", "Florence fennel seed", "fenouil de Florence", "5 kg"],
          ["Kvannefrö", "Angelica seed", "semences d'angélique", "550 g"],
          ["Alkohol 85 %", "Alcohol, 85 %", "alcool à 85 degrés", "96 l"],
        ],
        steps: {
          sv: [
            "Låt dra och destillera som för en färgad absint, men hoppa över färgningen.",
            "Rektifiera destillatet (destillera om det).",
            "Späd till 74 %.",
          ],
          en: [
            "Steep and distil as for a coloured absinthe, but leave out the colouring.",
            "Rectify the distillate (distil it again).",
            "Reduce to 74 %.",
          ],
        },
      },
    ],
    notes: {
      sv: ["Den franska transkriptionen från 2004 säger 95 liter alkohol. Den skannade sidan säger 96 liter."],
      en: ["The 2004 French transcription says 95 litres of alcohol. The scanned page says 96 litres."],
    },
  },
  {
    id: "essences",
    fr: "Absinthe par les essences",
    title: { sv: "Absint av eteriska oljor", en: "Absinthe from essential oils" },
    pages: [398, 399],
    dose: {
      sv: "Utan destillation: oljorna löses i alkohol. Fritsch säger att metoden är sämre, men användbar i varma länder utan bra utrustning. Oljorna måste vara väl rektifierade.",
      en: "No distillation: the oils are dissolved in alcohol. Fritsch says the method is not as good, but useful in hot countries without good equipment. The oils must be well rectified.",
    },
    parts: [
      {
        heading: { sv: "Vanlig: 100 liter, 46 %", en: "Ordinary: 100 litres, 46 %" },
        rows: [
          ["Malörtsolja", "Grand wormwood oil", "essence d'absinthe (grande)", "30 g"],
          ["Stjärnanisolja", "Star anise oil", "essence de badiane", "50 g"],
          ["Anisolja", "Anise oil", "essence d'anis", "10 g"],
          ["Söt fänkålsolja", "Sweet fennel oil", "essence de fenouil doux", "10 g"],
          ["Alkohol 90 %", "Alcohol, 90 %", "alcool à 90 degrés", "51 l"],
          ["Vatten", "Water", "eau commune", "49 l"],
        ],
        steps: {
          sv: [
            "Lös oljorna i alkoholen och blanda väl.",
            "Tillsätt vattnet.",
            "Färga med vegetabiliskt grönt färgämne och sockerkulör.",
            "Låt vila en tid innan du serverar.",
          ],
          en: [
            "Dissolve the oils in the alcohol and mix well.",
            "Add the water.",
            "Colour with vegetable green and caramel.",
            "Let it rest for some time before you serve it.",
          ],
        },
      },
      {
        heading: { sv: "Halvfin: 100 liter, 53 %", en: "Half-fine: 100 litres, 53 %" },
        rows: [
          ["Malörtsolja", "Grand wormwood oil", "essence de grande absinthe", "25 g"],
          ["Olja av romersk malört", "Roman wormwood oil", "essence de petite absinthe", "10 g"],
          ["Pepparmyntsolja", "Peppermint oil", "essence de menthe poivrée", "5 g"],
          ["Isopolja", "Hyssop oil", "essence d'hysope", "3 g"],
          ["Kvanneolja", "Angelica oil", "essence d'angélique", "3 g"],
          ["Anisolja", "Anise oil", "essence d'anis", "50 g"],
          ["Stjärnanisolja", "Star anise oil", "essence de badiane", "40 g"],
          ["Söt fänkålsolja", "Sweet fennel oil", "essence de fenouil doux", "15 g"],
          ["Alkohol 90 %", "Alcohol, 90 %", "alcool à 90 degrés", "58.5 l"],
          ["Vatten", "Water", "eau commune", "34.5 l"],
        ],
        steps: { sv: ["Gör som för den vanliga."], en: ["Work as for the ordinary."] },
      },
      {
        heading: { sv: "Fin: 100 liter, 65 %", en: "Fine: 100 litres, 65 %" },
        rows: [
          ["Malörtsolja", "Grand wormwood oil", "essence de grande absinthe", "25 g"],
          ["Olja av romersk malört", "Roman wormwood oil", "essence de petite absinthe", "10 g"],
          ["Isopolja", "Hyssop oil", "essence d'hysope", "5 g"],
          ["Melissolja", "Lemon balm oil", "essence de mélisse", "5 g"],
          ["Anisolja", "Anise oil", "essence d'anis", "75 g"],
          ["Stjärnanisolja", "Star anise oil", "essence de badiane", "75 g"],
          ["Söt fänkålsolja", "Sweet fennel oil", "essence de fenouil doux", "25 g"],
          ["Korianderolja", "Coriander oil", "essence de coriandre", "2 g"],
        ],
        steps: { sv: ["Gör som för den vanliga."], en: ["Work as for the ordinary."] },
      },
    ],
    notes: {
      sv: [
        "Boken anger ingen mängd alkohol och vatten för den fina. Räkna själv: 65 × 100 / 90 ≈ 72 liter alkohol 90 %, och fyll sedan på med vatten till 100 liter. Blandningen krymper, så mät styrkan och justera.",
        "Den franska transkriptionen från 2004 säger isopolja 3 g i den fina. Den skannade sidan säger 5 g.",
      ],
      en: [
        "The book gives no alcohol and water for the fine. Calculate it: 65 × 100 / 90 ≈ 72 litres of 90 % alcohol, then fill up with water to 100 litres. The mixture shrinks, so measure the strength and adjust.",
        "The 2004 French transcription gives hyssop oil 3 g in the fine. The scanned page says 5 g.",
      ],
    },
  },
  {
    id: "extrait",
    fr: "Fabrication instantanée d'absinthe suisse par l'extrait d'absinthe",
    title: { sv: "Absint av absintextrakt", en: "Instant absinthe from extract" },
    pages: [400, 401],
    dose: {
      sv: "100 liter, 72 %. Ett färdigt, koncentrerat extrakt från firman G. Prêcheur, 13 rue Quincampoix, Paris. Det finns inte längre, så receptet är historiskt.",
      en: "100 litres, 72 %. A ready-made, concentrated extract from the firm of G. Prêcheur, 13 rue Quincampoix, Paris. It no longer exists, so this recipe is of historical interest.",
    },
    parts: [
      {
        heading: { sv: "Ingredienser", en: "Ingredients" },
        rows: [
          ["Absintextrakt (Prêcheur)", "Absinthe extract (Prêcheur)", "extrait d'absinthe", "200 g"],
          ["Vegetabiliskt färgämne", "Vegetable colour", "couleur végétale", "250 g"],
          ["Neutral alkohol 90 %", "Neutral alcohol, 90 %", "alcool bon goût à 90°", "80 l"],
          ["Rent vatten", "Pure water", "eau pure", "20 l"],
        ],
        steps: {
          sv: [
            "Lös extraktet i alkoholen. Rör om väl.",
            "Tillsätt vattnet. Styrkan blir 72 %.",
            "Skaka färgämnet väl, häll i det och rör om. Färga aldrig förrän spädningen är klar.",
          ],
          en: [
            "Dissolve the extract in the alcohol. Stir well.",
            "Add the water. The strength becomes 72 %.",
            "Shake the colour well, pour it in and stir. Never colour before the dilution is finished.",
          ],
        },
      },
      {
        heading: { sv: "Andra styrkor: alkohol 90 % = styrka × 100 / 90", en: "Other strengths: 90 % alcohol = strength × 100 / 90" },
        cols: { sv: ["Styrka", "Alkohol 90 %", "Vatten"], en: ["Strength", "90 % alcohol", "Water"] },
        table: [
          ["72 %", "80 l", "20 l"],
          ["60 %", "67 l", "33 l"],
          ["50 %", "56 l", "44 l"],
        ],
      },
    ],
    notes: {
      sv: [
        "Paris stads laboratorium analyserade absinten och fann den god (16 maj 1889, nr 1825).",
        "Texten nämner 65 %, 60 %, 55 % och 45 %, men tabellen räknar på 72 %, 60 % och 50 %. Den skillnaden finns i originalet.",
      ],
      en: [
        "The Paris municipal laboratory analysed the absinthe and found it good (16 May 1889, no. 1825).",
        "The text names 65 %, 60 %, 55 % and 45 %, but the table uses 72 %, 60 % and 50 %. That difference is in the original.",
      ],
    },
  },
  {
    id: "hjalp",
    fr: "Gaïac, badiane, réglisse, collage",
    title: { sv: "Hjälpberedningar", en: "Helper preparations" },
    pages: [389, 390, 391],
    dose: { sv: "Recepten ovan hänvisar till dessa.", en: "The recipes above refer to these." },
    parts: [
      {
        heading: { sv: "Guajakextrakt (\"vitt extrakt\")", en: "Guaiac extract (\"white extract\")" },
        text: {
          sv: "Guajakharts gör att absinten blir vit och grumlig när man häller i vatten. Dos: 2 liter extrakt per 1000 liter absint.",
          en: "Guaiac resin makes the absinthe turn white and cloudy when water is added. Dose: 2 litres of extract per 1000 litres of absinthe.",
        },
        steps: {
          sv: [
            "Stöt guajakhartset i en bronsmortel.",
            "Lägg det i ett stenkrus och häll över 2 liter alkohol 95 %.",
            "Låt dra i 15 dagar. Rör ibland med en spatel. Hartset löser sig med 100 g per liter.",
          ],
          en: [
            "Grind the guaiac resin in a bronze mortar.",
            "Put it in a stoneware pot and pour 2 litres of 95 % alcohol over it.",
            "Leave it for 15 days. Stir from time to time with a spatula. The resin dissolves at 100 g per litre.",
          ],
        },
        after: {
          sv: "Fritsch varnar: guajak ger en strävhet och torrhet långt bak i halsen, som absintdrickare lätt känner igen. Använd det bara i billig absint med låg styrka.",
          en: "Fritsch warns that guaiac gives a harshness and a dryness at the back of the throat that absinthe drinkers easily recognise. Use it only in cheap, low-strength absinthe.",
        },
      },
      {
        heading: { sv: "Stjärnanisolja", en: "Star anise oil" },
        text: {
          sv: "Dos: 500 g per 1000 liter absint (0,5 g per liter). Lös oljan i alkohol 90 %, 6 g olja per liter alkohol.",
          en: "Dose: 500 g per 1000 litres of absinthe (0.5 g per litre). Dissolve the oil in 90 % alcohol, 6 g of oil per litre of alcohol.",
        },
      },
      {
        heading: { sv: "Lakritsrotpulver", en: "Liquorice powder" },
        text: {
          sv: "Ger glans och mjukhet, som en sorts lagring, och klarar samtidigt absinten. Dos: 25 g per 100 liter.",
          en: "Gives brilliance and smoothness, like a kind of ageing, and also fines the absinthe. Dose: 25 g per 100 litres.",
        },
        steps: {
          sv: ["Blanda pulvret med 10 gånger sin vikt vatten.", "Häll blandningen i absinten och rör kraftigt.", "Låt stå i 12 timmar."],
          en: ["Mix the powder with 10 times its weight of water.", "Pour it into the absinthe and stir hard.", "Leave it for 12 hours."],
        },
      },
      {
        heading: { sv: "Klarning med spansk lera", en: "Fining with Spanish clay" },
        text: {
          sv: "Spansk lera (terre d'Espagne) är ett klarningsmedel, jämför bentonit. Dos: 100 g per 100 liter.",
          en: "Spanish clay (terre d'Espagne) is a fining agent, similar to bentonite. Dose: 100 g per 100 litres.",
        },
        steps: {
          sv: [
            "Pulvrisera leran och lös den i kokande vatten. Rör om och låt sjunka.",
            "Häll bort det första vattnet, eftersom det smakar illa.",
            "Fyll på med nytt vatten med 10 % alkohol, så håller sig leran.",
          ],
          en: [
            "Grind the clay and dissolve it in boiling water. Stir and let it settle.",
            "Pour away the first water, because it tastes bad.",
            "Add new water with 10 % alcohol, so that the clay keeps.",
          ],
        },
        after: {
          sv: "Absint med hög styrka klarnar av sig själv om den får stå en tid.",
          en: "High-strength absinthe clears by itself if it rests for some time.",
        },
      },
    ],
  },
];

export const glossary = [
  ["grande absinthe", "malört, Artemisia absinthium", "grand wormwood, Artemisia absinthium"],
  ["petite absinthe", "romersk malört, Artemisia pontica", "Roman wormwood, Artemisia pontica"],
  ["sèche et mondée", "torkad och rensad (utan stjälk)", "dried and cleaned (no stalks)"],
  ["anis vert", "anis, Pimpinella anisum", "green anise, Pimpinella anisum"],
  ["badiane", "stjärnanis", "star anise"],
  ["fenouil de Florence", "florentinsk fänkål", "Florence fennel"],
  ["hysope", "isop", "hyssop"],
  ["mélisse citronnée", "citronmeliss", "lemon balm"],
  ["carvi", "kummin", "caraway"],
  ["véronique", "ärenpris", "speedwell"],
  ["génépi", "génépi, fjällmalört", "génépi, alpine wormwood"],
  ["essence", "eterisk olja", "essential oil"],
  ["cucurbite", "destillationspanna", "still pot"],
  ["colorateur", "färgningskärl", "colouring vessel"],
  ["flegmes", "för- och efterlopp", "heads and tails"],
  ["esprit parfumé", "aromdestillat", "flavoured spirit"],
  ["quantité suffisante", "så mycket som behövs", "as much as needed"],
  ["degrés", "% alkohol (Gay-Lussac)", "% alcohol by volume (Gay-Lussac)"],
];

// Values that differ from the scan in other versions of the text.
export const corrections = [
  [{ sv: "Pontarlier, alkohol", en: "Pontarlier, alcohol" }, "05 l", "95 l", { sv: "Gallicas OCR", en: "Gallica OCR" }],
  [{ sv: "Extrafin, kummin och kvannerot", en: "Extra-fine, caraway and angelica" }, { sv: "ihopblandade", en: "mixed up" }, "500 g, 250 g", { sv: "Gallicas OCR", en: "Gallica OCR" }],
  [{ sv: "Oljor, vanlig, anisolja", en: "Oils, ordinary, anise oil" }, { sv: "saknas", en: "missing" }, "10 g", { sv: "Gallicas OCR", en: "Gallica OCR" }],
  [{ sv: "Vit schweizisk, alkohol", en: "White Swiss, alcohol" }, "95 l", "96 l", { sv: "transkription 2004", en: "2004 transcription" }],
  [{ sv: "Oljor, fin, isopolja", en: "Oils, fine, hyssop oil" }, "3 g", "5 g", { sv: "transkription 2004", en: "2004 transcription" }],
];

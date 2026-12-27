const ITEM = "Vanilla Latte";

const MENU = {
  "Vanilla Latte": { pics: ["s1_01", "s1_02", "s1_03", "s1_10", "s1_11", "s1_16"], name: "vanilla latte",
    syrups: ["Vanilla syrup", "Sugar-free vanilla syrup"], words: ["Velvety", "Fragrant", "Silky", "Poured", "Topped"] },
  "Chai Latte": { pics: ["s1_06", "s1_07", "s1_09", "s1_14", "s1_15", "s1_17"], name: "chai latte",
    syrups: ["Chai syrup", "Sugar-free chai syrup"], words: ["Silky", "Bold", "Richly creamy", "Brewed", "Combined"] },
  "Strawberry Yogurt Smoothie": { pics: ["s1_04", "s1_05", "s1_08", "s1_12", "s1_13", "s1_18"], name: "strawberry yogurt smoothie",
    syrups: ["Strawberry syrup", "Sugar-free strawberry syrup"], words: ["Velvety", "Ripe", "Thick", "Luscious", "Sliced", "Plain"] }
}[ITEM];
const LEVEL = ["Very low", "Very high"];
const FORM = {
  key: "t7",
  post: "https://script.google.com/macros/s/AKfycbxWQkGhrVAFjmUWjxQWAyup4vho1Dt7PzLV_NaFGxYlwuM2elMf7AqfTJ-TuDFJfUvO/exec",
  parts: [{ id: "s1", pics: MENU.pics, text: CAFE, wide: 600, pages: [
    one({ c: "a11", t: "The likelihood that I would order this menu item is...", s: LEVEL },
      { c: "a12", t: "The probability that I would consider ordering this menu item is...", s: LEVEL },
      { c: "a13", t: "My willingness to order this menu item is...", s: LEVEL }),
    one({ c: "a21", t: "I am willing to pay more for this menu item.", s: AGREE },
      { c: "a22", t: "I am willing to pay a higher price for this menu item.", s: AGREE },
      { c: "a23", t: "I am willing to spend extra money to purchase this menu item.", s: AGREE }),
    one({ c: "a31", t: "This menu item is absolutely typical of healthy drinks.", s: AGREE },
      { c: "a32", t: "If you ask other people they would say that this menu item is characteristic of healthy drinks.", s: AGREE }),
    TASTE("a4"),
    HEALTH("a5"),
    one({ c: "a61", t: "How conflicted do you feel about deciding whether or not to order this menu item?", s: MUCH },
      { c: "a62", t: "To what extent does ordering this menu item conflict with the goals that you hold?", s: MUCH },
      { c: "a63", t: "To what extent does ordering this menu item go against your lifestyle goals?", s: MUCH }),
    one({ c: "a71", t: "This purchase is an investment in my well-being, not just an indulgence.", s: AGREE },
      { c: "a72", t: "Choosing this option allows me to enjoy the treat/experience guilt-free.", s: AGREE },
      { c: "a73", t: "The benefits of this menu item are significant enough to justify purchasing it.", s: AGREE }),
    one({ c: "a81", t: "I would feel guilty having this menu item.", s: AGREE },
      { c: "a82", t: "Having this menu item would make me feel very guilty.", s: AGREE }),
    ...DRINK("b1", MENU.syrups, MENU.words),
    CHECK("b21"),
    one({ c: "b31", t: "Please indicate how hungry you are right now.", s: MUCH }),
    one({ c: "b41", t: "Please indicate how familiar you are with this menu item.", s: MUCH },
      { c: "b42", t: "How much do you like " + MENU.name + "?", s: MUCH }),
    EATING("b5"),
    one({ c: "b61", t: "Eating healthily is important to me.", s: AGREE },
      { c: "b62", t: "The healthiness of food has a strong impact on my food choices.", s: AGREE },
      { c: "b63", t: "I am very particular about the healthiness of the food I eat.", s: AGREE },
      { c: "b64", t: "It is important for me that my daily diet contains a lot of vitamins and minerals.", s: AGREE },
      { c: "b65", t: "The healthiness of snacks matters to me.", s: AGREE })
  ] }],
  last: [ABOUT("d1"), REAL("d2")]
};

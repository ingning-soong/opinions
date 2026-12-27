const pics = (p, n) => Array.from({ length: n }, (_, i) => p + String(i + 1).padStart(2, "0"));
const NAMES = {
  x: ["dieters", "dieter", "healthy eaters", "healthy eater"],
  y: ["calorie counters", "calorie counter", "wellness seekers", "wellness seeker"],
  z: ["dieters", "dieter", "health-conscious eaters", "health-conscious eater"]
};
const FORM = {
  key: "k4",
  post: "https://script.google.com/macros/s/AKfycbycSv2unxjM7j5aU5QmKC_DcrOnCZEOBwgbjV4XgvVCEekZjPKOvGBh9rZSQeTxoBgHOQ/exec",
  parts: [
    { id: "s1", pics: pics("s1_", 15), text: CAFE, wide: 600, pages: [
      TASTE("a1"),
      ...DRINK("a2", ["Vanilla syrup", "Sugar-free vanilla syrup", "Chai syrup", "Sugar-free chai syrup", "Strawberry syrup", "Sugar-free strawberry syrup"],
        ["Velvety", "Fragrant", "Silky", "Bold", "Richly creamy", "Ripe", "Thick", "Luscious", "Poured", "Topped", "Brewed", "Combined", "Sliced", "Plain"]),
      CHECK("a31"),
      REAL("a4")
    ] },
    { id: "s2", pics: pics("s2_", 12), wide: 420,
      text: "It is mid-afternoon on a weekday. You are feeling a little hungry, so you open the AI assistant app you have been using in your daily life for some time. The app is connected to your food log, so it knows your eating habits, including what you have eaten so far today.",
      mix: 4, pages: [
      one({ c: "b11", t: "I feel that I have earned a treat.", s: AGREE },
        { c: "b12", t: "I feel that I deserve a treat right now.", s: AGREE },
        { c: "b13", t: "Having an indulgent treat now would feel like a reward.", s: AGREE }),
      one({ c: "b21", t: "It is important to me that my next food choice is consistent with my healthy eating goal.", s: AGREE },
        { c: "b22", t: "I would feel uncomfortable if my next food choice contradicted my healthy eating goal.", s: AGREE },
        { c: "b23", t: "I want to make an effort to keep my next food choice consistent with my healthy eating goal.", s: AGREE }),
      one({ c: "b31", t: "I want to finish today's healthy eating goal.", s: AGREE },
        { c: "b32", t: "I want to reach my full healthy eating target for today.", s: AGREE }),
      one({ c: "b41", t: "I feel I have already proven that I eat healthily.", s: AGREE },
        { c: "b42", t: "My food choices so far show that I am a healthy eater.", s: AGREE }),
      one({ c: "b51", t: "How much progress do you feel you have made toward healthy eating today?", s: ["No progress at all", "A lot of progress"] },
        { c: "b52", t: "How committed do you feel to healthy eating?", s: ["Not committed at all", "Very committed"] }),
      one({ c: "b53", t: "Which of the following best describes the AI assistant's message about your eating?",
        o: ["I had already done a lot of healthy eating today.", "Healthy eating is an important goal for me.", "Neither of these", DK] }),
      one({ c: "b54", t: "The AI assistant's message focused on how much I had already accomplished today.", s: AGREE },
        { c: "b55", t: "The AI assistant's message focused on how much healthy eating matters to me.", s: AGREE }),
      INFO("b61", "15g protein", "15g fiber"),
      one({ c: "b62", t: "What kind of snack was the menu item you saw?", o: ["Banana bread", "Protein banana bread", DK] }),
      CHECK("b71"),
      REAL("b8")
    ] },
    { id: "s3", pics: pics("s3_", 9), wide: 600,
      text: "It is lunchtime on a weekday. You walk into a casual sandwich shop nearby to get lunch. While looking at the menu board in the shop, you notice the following item.",
      names: { s3_01: NAMES.z, s3_02: NAMES.x, s3_03: NAMES.z, s3_04: NAMES.x, s3_05: NAMES.y, s3_06: NAMES.x, s3_07: NAMES.y, s3_08: NAMES.z, s3_09: NAMES.z },
      pages: [
      TASTE("d1"),
      HEALTH("d2"),
      one({ c: "d31", t: "The personality of the people who order this menu item is consistent with how I see myself.", s: AGREE },
        { c: "d32", t: "The kinds of people who typically order this menu item are very much like me.", s: AGREE },
        { c: "d33", t: "A person similar to me orders this menu item.", s: AGREE },
        { c: "d34", t: "People who typically order this menu item are a mirror image of me.", s: AGREE },
        { c: "d35", t: "The typical people who order this menu item reflect the type of person I am.", s: AGREE }),
      { stem: "Imagine that other people see you ordering this menu item. To what extent do you believe they would…", items: [
        { c: "d41", s: ["…judge you", "be tolerant toward you"] },
        { c: "d42", s: ["…think negatively of you", "think positively of you"] },
        { c: "d43", s: ["…have a negative impression of you", "have a positive impression of you"] }] },
      INFO("d51", "Low-carb", "Low-sugar"),
      one({ c: "d52", t: "What kind of sandwich was the menu item you saw?", o: ["Low-carb BLT sandwich", "BLT sandwich", DK] }),
      one({ c: "d61", t: "Which of the following labels appeared on the menu item you saw?",
        o: ["Dieters' Pick", "Healthy Eaters' Pick", "Calorie Counters' Pick", "Wellness Seekers' Pick", "Popular with Dieters", "Popular with Health-Conscious Eaters", "No label was shown", DK] }),
      one({ c: "d62", t: "The label suggested that this menu item is popular with people who are on a diet.", s: AGREE },
        { c: "d63", t: "The label suggested that this menu item is popular with people who eat healthily.", s: AGREE }),
      one({ c: "d64", t: "Which of the following words appeared on the label of the menu item you saw? Please select all that apply.",
        m: ["Dieters", "Calorie Counters", "Chef's", "Healthy Eaters", "Wellness Seekers", "Local", "Health-Conscious Eaters", DK] }),
      one({ c: "d71", t: "How much do you like {0}?", s: MUCH },
        { c: "d72", t: "Would you want to be thought of as a {1}?", s: MUCH },
        { c: "d73", t: "How much do you like {2}?", s: MUCH },
        { c: "d74", t: "Would you want to be thought of as a {3}?", s: MUCH }),
      one({ c: "d75", t: "I dislike the associations of this menu item.", s: AGREE },
        { c: "d76", t: "I want to avoid being associated with this menu item.", s: AGREE },
        { c: "d77", t: "This menu item reflects who I do not want to be.", s: AGREE }),
      CHECK("d81"),
      REAL("d9")
    ] }
  ],
  last: [
    one({ c: "e11", t: "I think of myself as someone who is concerned with my weight.", s: AGREE },
      { c: "e12", t: "I think of myself as a dieter.", s: AGREE },
      { c: "e13", t: "I think of myself as a healthy eater.", s: AGREE },
      { c: "e14", t: "I think of myself as someone who eats healthily.", s: AGREE }),
    EATING("e2"),
    ABOUT("e3")
  ]
};

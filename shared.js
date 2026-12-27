const AGREE = ["Strongly disagree", "Strongly agree", "Neutral"];
const MUCH = ["Not at all", "Very much"];
const DK = "I don't remember";
const LOOK = "Please look at the image on the screen carefully. You will then answer some questions about it.";
const READ = "Please read the following situation and imagine that you are in it.";

const CONSENT = {
  text: [
    "You are invited to participate in a short research study. This study aims to evaluate consumer perceptions of various foods served in cafes and restaurants. If you choose to participate, you will review brief scenarios and complete a short survey rating each one. The survey will take about 5 ~ 10 minutes of your time.",
    "There are no direct benefits to you from participating in this study, and it involves no more than minimal risk. Some questions may make you feel uncomfortable. Participation is voluntary, and you may refuse to answer any question or stop at any time without penalty. There is no cost to participate. Compensation, including any applicable screen-out payment, is provided through Prolific as listed on the study page. All collected information will be kept confidential and stored under a code rather than your name. No personally identifiable information is collected, and all responses will be recorded using a code.",
    "All records will be stored in a locked facility at Kyonggi University located in South Korea for 3 years after completion of the study. After the storage time, the information gathered will be completely discarded.",
    "If you have any questions or concerns about the study, you may contact Dr. Eun Joo Kim at ejkim@kyonggi.ac.kr. For questions about your rights as a participant, you may contact the Kyonggi University Institutional Review Board at +82-31-249-1504",
    "If you agree to participate, please continue with the survey. If you do not wish to participate, please decline by selecting “I do not consent.”"
  ],
  items: [{ c: "c1", t: "I have read the above information and agree to participate in this study. I have been able to ask questions about the research study. I am an adult over 18 years old.",
    o: ["I consent, begin the survey.", "I do not consent. I do not wish to participate."] }],
  must: true, stop: ["c1", 2, "declined"]
};
const AGE = {
  items: [{ c: "c2", t: "What is your age?", o: ["Under 18 years old", "18-29", "30-39", "40-49", "50-59", "60+"] }],
  must: true, stop: ["c2", 1, "age"]
};
const CHECK = c => ({ items: [{ c, t: "Please select \"Disagree\"",
  o: ["Strongly disagree", "Disagree", "Somewhat disagree", "Neutral", "Somewhat agree", "Agree", "Strongly agree"] }] });
const REAL = p => ({ items: [
  { c: p + 1, t: "The scenario was highly realistic.", s: AGREE },
  { c: p + 2, t: "It was easy to project myself into the scenario.", s: AGREE },
  { c: p + 3, t: "It was easy to imagine the scenario happening in real life.", s: AGREE }] });
const EATING = p => ({ stem: "I eat what I eat…", items: [
  { c: p + 1, t: "…because I enjoy it", s: ["Never", "Always"] },
  { c: p + 2, t: "…in order to indulge myself", s: ["Never", "Always"] },
  { c: p + 3, t: "…in order to reward myself", s: ["Never", "Always"] }] });
const ABOUT = p => ({ items: [
  { c: p + 1, t: "What is your gender?", o: ["Male", "Female", "Others"] },
  { c: p + 2, t: "What is your marital status?", o: ["Single (never married)", "Married", "Divorced/Widowed/Separated", "Others"] },
  { c: p + 3, t: "What is the highest level of education you have completed?", o: ["High school or less", "Some college", "Bachelor's degree", "Graduate degree or more"] },
  { c: p + 4, t: "What was your total household income before taxes during the past 12 months?", o: ["Less than $50,000", "$50,000 - $74,999", "$75,000 - $99,999", "$100,000 - $149,999", "$150,000 or more"] }] });

const CAFE = "It is a weekday afternoon. You stop by a café and decide to order a drink at the self-service kiosk. As you browse the menu, you see the following item.";
const one = (...items) => ({ items });
const TASTE = p => one({ c: p + 1, t: "I expect this menu item to taste great.", s: AGREE }, { c: p + 2, t: "I expect to enjoy having this menu item.", s: AGREE });
const HEALTH = p => one({ c: p + 1, t: "I believe this menu item is healthy.", s: AGREE }, { c: p + 2, t: "I believe this menu item is nutritious.", s: AGREE });
const INFO = (c, a, b) => one({ c, t: "Did the menu item you reviewed contain information about its nutrient content?", o: [a, b, "No nutrient information was given", DK] });
const DRINK = (p, syrups, words) => [
  one({ c: p + 1, t: "What kind of syrup was in the menu item you saw?", o: [...syrups, DK] }),
  INFO(p + 2, "Sugar-free", "Protein added"),
  one({ c: p + 3, t: "In which section of the menu was the drink you saw listed?", o: ["Healthy", "Seasonal", "No section name was shown", DK] }),
  one({ c: p + 4, t: "This menu item was presented in a healthy section of the menu.", s: AGREE }),
  one({ c: p + 5, t: "This menu label attempts to convey the taste of the item.", s: AGREE }),
  one({ c: p + 6, t: "Which of the following words or phrases appeared in the description of the drink you evaluated? Please select all that apply.", m: [...words, DK] })
];

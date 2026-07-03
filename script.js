const birthMonthData = {
  January: 8.1,
  February: 7.6,
  March: 8.4,
  April: 8.0,
  May: 8.6,
  June: 8.3,
  July: 8.8,
  August: 9.1,
  September: 8.9,
  October: 8.7,
  November: 8.0,
  December: 7.5,
};

const handData = { "Right-handed": 88,
  "Left-handed": 10,
  "Both (ambidextrous)": 2,};

const clockData = {"Early bird": 35,
  "Night owl": 40,
  "Changes day to day": 25,
};

const drinkData = {"Coffee person": 55,
  "Tea person": 25,
  "Neither, thanks": 20,};

const petData = {"Dog person": 45,
  "Cat person": 30,
  "Loves both equally": 15,
  "Not really a pet person": 10,};

const siblingData = {"Only child": 20,
  "1 sibling": 40,
  "2 siblings": 25,
  "3 or more siblings": 15,
};

const traitNotes = {birthMonth:
    "Birth rates shift a little through the year because of seasonal patterns, so some months are just a bit more common than others.",
  hand: "Right-handedness is the clear majority worldwide, which is why lefties tend to notice scissors were not made for them.",
  clock:
    "Chronotype (whether you're a morning or night person) is partly genetic, and shifts naturally as people get older.",
  drink:
    "Coffee edges out tea globally, though this really depends a lot on which country you grew up in.",
  pet: "Dog ownership is a bit more common than cat ownership in most surveys, but cat people are a loyal bunch.",
siblings:
    "Family size varies a ton by country and generation, so 'average' here is really a rough global blend.",
};

const form = document.getElementById("rarity-form");
const formSection = document.getElementById("form-section");
const resultSection = document.getElementById("result-section");
const resetBtn = document.getElementById("reset-btn");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

const birthMonth = document.getElementById("birth-month").value;
  const hand = form.querySelector('input[name="hand"]:checked').value;
  const clock = form.querySelector('input[name="clock"]:checked').value;
  const drink = form.querySelector('input[name="drink"]:checked').value;
  const pet = form.querySelector('input[name="pet"]:checked').value;
  const siblings = document.getElementById("siblings").value;

  const chosenTraits = [
    { key: "birthMonth", label: "BIRTH MONTH", value: birthMonth, percent: birthMonthData[birthMonth] },
    { key: "hand", label: "HANDEDNESS", value: hand, percent: handData[hand] },
    { key: "clock", label: "BODY CLOCK", value: clock, percent: clockData[clock] },
    { key: "drink", label: "DRINK OF CHOICE", value: drink, percent: drinkData[drink] },
    { key: "pet", label: "PET PREFERENCE", value: pet, percent: petData[pet] },
    { key: "siblings", label: "SIBLINGS", value: siblings, percent: siblingData[siblings] },
  ];

  showResult(chosenTraits, birthMonth);
});

resetBtn.addEventListener("click", function () {
  resultSection.hidden = true;
  formSection.hidden = false;
  form.reset();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function showResult(traits, birthMonth) {
  
  let combinedProbability = 1;
  traits.forEach(function (trait) {
    combinedProbability *= trait.percent / 100;
  });

  const oneInX = Math.round(1 / combinedProbability);
  const referencePopulation = 8_100_000_000;
  const estimatedMatches = Math.max(1, Math.round(referencePopulation * combinedProbability));

  const randomTag = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("specimen-id").textContent = `SPECIMEN #HS-${randomTag}`;

  document.getElementById("rarity-headline").textContent =
    `You are 1 in ${oneInX.toLocaleString()}`;

  document.getElementById("rarity-sub").textContent =
    `Roughly ${estimatedMatches.toLocaleString()} people worldwide are estimated to share this exact combination of traits.`;

  const meterPercent = Math.min(100, Math.log10(oneInX) * 14);
  document.getElementById("rarity-meter-fill").style.width = meterPercent + "%";










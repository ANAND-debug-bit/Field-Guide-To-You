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

  const statRow = document.getElementById("stat-row");
  statRow.innerHTML = `
    <div class="stat-box">
      <div class="stat-number">${(referencePopulation / 1_000_000_000).toFixed(1)}B</div>
      <div class="stat-caption">reference population</div>
    </div>
    <div class="stat-box">
      <div class="stat-number">${(combinedProbability * 100).toFixed(6)}%</div>
      <div class="stat-caption">combined odds</div>
    </div>
    <div class="stat-box">
      <div class="stat-number">${estimatedMatches.toLocaleString()}</div>
      <div class="stat-caption">estimated matches</div>
    </div>
  `;
  
  const breakdownContainer = document.getElementById("trait-breakdown");
  breakdownContainer.innerHTML = ""; 
  traits.forEach(function (trait) {
    const card = document.createElement("div");
    card.className = "trait-card";
    card.innerHTML = `
      <div class="trait-card-top">
        <span class="trait-name">${trait.label}</span>
        <span class="trait-percent">${trait.percent}% share this</span>
      </div>
      <div class="trait-value">${trait.value}</div>
      <p class="trait-note">${traitNotes[trait.key]}</p>`;
    breakdownContainer.appendChild(card);
  });

  drawBarChart(birthMonth);

  // Swap the form out for the results
  formSection.hidden = true;
  resultSection.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// draws all 12 birthday month bars and lights up whichever one the user picked :)
function drawBarChart(selectedMonth) {
  const chart = document.getElementById("bar-chart");
  chart.innerHTML = "";

  const months = Object.keys(birthMonthData);
  const highestValue = Math.max(...Object.values(birthMonthData));

  months.forEach(function (month) {
    const bar = document.createElement("div");
    bar.className = "bar" + (month === selectedMonth ? " active" : "");

    const heightPercent = (birthMonthData[month] / highestValue) * 100;
    bar.style.height = heightPercent + "%";
    bar.title = `${month}: ${birthMonthData[month]}%`;
    chart.appendChild(bar); });
}


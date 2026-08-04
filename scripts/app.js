// =========================
// FULL RECIPE DATASET (HOMEPAGE ONLY)
// =========================

const recipes = [
  {
    id: 1,
    name: "Baked Feta Pasta",
    category: "5-ingredients",
    difficulty: "Easy",
    time: "30 min",
    ingredients: ["feta", "cherry tomatoes", "pasta", "olive oil", "garlic"],
    image: "images/baked-feta-pasta.webp",
    description: "The viral TikTok pasta — creamy, tangy, and unbelievably simple."
  },
  {
    id: 2,
    name: "Honey Garlic Chicken",
    category: "5-ingredients",
    difficulty: "Easy",
    time: "20 min",
    ingredients: ["chicken", "honey", "soy sauce", "garlic", "butter"],
    image: "images/honey-garlic-chicken1.webp",
    description: "Sweet, sticky, garlicky chicken made in one pan — a global favorite."
  },
  {
    id: 3,
    name: "Smashburger Tacos",
    category: "special",
    difficulty: "Easy",
    time: "15 min",
    ingredients: ["ground beef", "tortillas", "cheese", "onion", "pickles"],
    image: "images/quesadilla3.webp",
    description: "The TikTok sensation — crispy beef, melty cheese, and soft tortillas."
  },
  {
    id: 4,
    name: "Ramen Lasagna",
    category: "special",
    difficulty: "Medium",
    time: "25 min",
    ingredients: ["ramen", "cheese", "tomato sauce", "garlic"],
    image: "images/pasta-medium.webp",
    description: "A fun, viral twist on classic lasagna using ramen noodles."
  },
  {
    id: 5,
    name: "Tortilla Pizza",
    category: "quick",
    difficulty: "Easy",
    time: "10 min",
    ingredients: ["tortilla", "cheese", "sauce", "toppings"],
    image: "images/spaghetti-medium.webp",
    description: "Crispy, fast, and customizable — a TikTok favorite."
  },
  {
    id: 6,
    name: "Grinder Salad Sandwich",
    category: "5-10",
    difficulty: "Easy",
    time: "15 min",
    ingredients: ["hoagie roll", "lettuce", "mayo", "meats", "cheese"],
    image: "images/salads.webp",
    description: "The viral sandwich with the famous creamy grinder salad."
  },
  {
    id: 7,
    name: "Sushi Bake",
    category: "special",
    difficulty: "Medium",
    time: "30 min",
    ingredients: ["rice", "crab", "mayo", "sriracha", "seaweed"],
    image: "images/fresh-ingredients-large.webp",
    description: "A warm, creamy, crowd‑pleasing sushi casserole."
  },
  {
    id: 8,
    name: "Chicken Caesar Wraps",
    category: "quick",
    difficulty: "Easy",
    time: "10 min",
    ingredients: ["chicken", "tortilla", "lettuce", "Caesar dressing"],
    image: "images/chicken-main.webp",
    description: "A fresh, crunchy wrap perfect for lunch or dinner."
  }
];

// =========================
// HELPERS
// =========================

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function createRecipeCardHTML(recipe) {
  return `
    <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
    <h4>${recipe.name}</h4>
    <p>${recipe.description}</p>
    <p><strong>Time:</strong> ${recipe.time}</p>
    <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
  `;
}

// =========================
// HOMEPAGE SECTIONS
// =========================

function renderRecipeOfTheDay() {
  const container = document.querySelector("#recipe-of-day-content");
  if (!container) return;

  const recipe = getRandomItem(recipes);
  container.innerHTML = createRecipeCardHTML(recipe);
}

function renderFeaturedRecipes() {
  const mostPopularContainer = document.querySelector("#most-popular-content");
  const budgetWeekContainer = document.querySelector("#budget-week-content");
  const quickFiveContainer = document.querySelector("#quick-five-content");

  if (!mostPopularContainer || !budgetWeekContainer || !quickFiveContainer) return;

  const mostPopular = getRandomItem(recipes);
  mostPopularContainer.innerHTML = createRecipeCardHTML(mostPopular);

  const budgetRecipes = recipes.filter(r => r.category === "budget");
  if (budgetRecipes.length > 0) {
    budgetWeekContainer.innerHTML = createRecipeCardHTML(getRandomItem(budgetRecipes));
  }

  const quickRecipes = recipes.filter(r => r.category === "quick");
  if (quickRecipes.length > 0) {
    quickFiveContainer.innerHTML = createRecipeCardHTML(getRandomItem(quickRecipes));
  }
}

function renderSpecialtyRecipes() {
  const fiveIngredientContainer = document.querySelector("#five-ingredient-content");
  const fiveTenContainer = document.querySelector("#five-ten-content");
  const specialContainer = document.querySelector("#special-recipes-content");

  if (!fiveIngredientContainer || !fiveTenContainer || !specialContainer) return;

  const fiveIngredientRecipes = recipes.filter(r => r.category === "5-ingredients");
  if (fiveIngredientRecipes.length > 0) {
    fiveIngredientContainer.innerHTML = createRecipeCardHTML(getRandomItem(fiveIngredientRecipes));
  }

  const fiveTenRecipes = recipes.filter(r => r.category === "5-10");
  if (fiveTenRecipes.length > 0) {
    fiveTenContainer.innerHTML = createRecipeCardHTML(getRandomItem(fiveTenRecipes));
  }

  const specialRecipes = recipes.filter(r => r.category === "special");
  if (specialRecipes.length > 0) {
    specialContainer.innerHTML = createRecipeCardHTML(getRandomItem(specialRecipes));
  }
}

// =========================
// RECURSION REQUIREMENT
// =========================

function countTotalIngredients(recipesList, index = 0) {
  if (index >= recipesList.length) return 0;
  return recipesList[index].ingredients.length + countTotalIngredients(recipesList, index + 1);
}

// =========================
// EXTERNAL LIBRARY (LODASH)
// =========================

function showUniqueIngredients() {
  const allIngredients = recipes.flatMap(r => r.ingredients);
  const unique = _.uniq(allIngredients);
  console.log("Unique ingredients (Lodash):", unique);
}

// =========================
// ABOUT PAGE CONTENT
// =========================

function renderAboutInfo() {
  const container = document.querySelector("#about-info");
  if (!container) return;

  const totalRecipes = recipes.length;
  const totalIngredients = countTotalIngredients(recipes);

  container.innerHTML = `
    <h2>Project Overview</h2>
    <p>Few Steps Meals is a simple web app that displays easy recipes using JavaScript.</p>
    <p><strong>Total recipes:</strong> ${totalRecipes}</p>
    <p><strong>Total ingredients (recursive count):</strong> ${totalIngredients}</p>
  `;
}

// =========================
// INITIALIZE PER PAGE
// =========================

document.addEventListener("DOMContentLoaded", () => {
  showUniqueIngredients();

  const body = document.body;

  if (body.classList.contains("fsm-home")) {
    renderRecipeOfTheDay();
    renderFeaturedRecipes();
    renderSpecialtyRecipes();
  }

  if (body.classList.contains("fsm-about")) {
    renderAboutInfo();
  }
});


function renderAboutInfo() {
  const container = document.querySelector("#about-info");
  if (!container) return;

  // Static numbers so the About page is always correct
  const totalRecipes = 30;

  container.innerHTML = `
    <h2>About Few Steps Meals</h2>
    <p>Few Steps Meals is a simple recipe app designed to help you cook fast, delicious meals with just a few ingredients.</p>
    <p>The app includes quick meals, budget-friendly ideas, healthy options, and fun trending recipes.</p>
    <p>You can search by ingredients, filter by category, and explore featured recipes on the homepage.</p>
    <p><strong>Total recipes available:</strong> ${totalRecipes}</p>
    <p><em>Behind the scenes, the app uses JavaScript arrays, DOM rendering, recursion, and Lodash to explore recipe data.</em></p>
  `;
}

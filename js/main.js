/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

const allRecipesSection=document.getElementById("all-recipes-section")
const recipesGrid = document.getElementById("recipes-grid");
const recipesCount = document.getElementById("recipes-count");



function displayMeals(meals) {
  let cartona = "";

  meals.forEach((meal) => {
    cartona += `
      <div
        class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
        data-meal-id="${meal.id}"
      >
        <div class="relative h-48 overflow-hidden">
          <img
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            src="${meal.thumbnail}"
            alt="${meal.name}"
            loading="lazy"
          />

          <div class="absolute bottom-3 left-3 flex gap-2">
            <span
              class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
            >
              ${meal.category}
            </span>

            <span
              class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
            >
              ${meal.area ?? "Unknown"}
            </span>
          </div>
        </div>

        <div class="p-4">
          <h3
            class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
          >
            ${meal.name}
          </h3>

          <p class="text-xs text-gray-600 mb-3 line-clamp-2">
            ${meal.instructions[0].slice(0, 70)}...
          </p>

          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-gray-900">
              <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
              ${meal.category}
            </span>

            <span class="font-semibold text-gray-500">
              <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
              ${meal.area ?? "Unknown"}
            </span>
          </div>
        </div>
      </div>
    `;
  });

  recipesGrid.innerHTML = cartona;
}


const BASE_URL = "https://nutriplan-api.vercel.app/api";

async function getMeals() {
  try {
    const response = await fetch(
      `${BASE_URL}/meals/search?page=1&limit=25`
    );

    const data = await response.json();

    displayMeals(data.results);

  } catch (error) {
    console.log(error);
  }
}

getMeals();

// /////////////////////////////////search by area/////////////////////////////////

const areasContainer = document.getElementById("areasContainer");

function displayAreas(areas) {
  let cartona = `
    <button
    class="area-btn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
    data-area="all"
  >
    All Recipes
  </button>
  `;

  areas.forEach((area) => {
    cartona += `
    <button
  class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
  data-area="${area.name}"
>
  ${area.name}
</button>
    `;
  });

  areasContainer.innerHTML = cartona;
}



async function getAreas() {
  try {
    const response = await fetch(`${BASE_URL}/meals/areas`);
    const data = await response.json();

    displayAreas(data.results);

  } catch (error) {
    console.log(error);
  }
}

getAreas();

areasContainer.addEventListener("click", function (e) {
  if (!e.target.classList.contains("area-btn")) return;

  const area = e.target.dataset.area;

  if (area === "all") {
    getMeals(); 
  } else {
    getMealsByArea(area);
  }
});

async function getMealsByArea(area) {
  try {
    const response = await fetch(
      `${BASE_URL}/meals/filter?area=${area}&page=1&limit=25`
    );

    const data = await response.json();

    console.log(data);

    displayMeals(data.results);

    updateRecipesCount(data.results.length, area);
  } catch (error) {
    console.log(error);
  }
}
// ///////////////////////////////////search by category///////////////////////
const categoryStyles = {
  Beef: {
    icon: "fa-drumstick-bite",
    iconColor: "from-red-500 to-pink-500",
    cardColor: "from-red-50 to-red-100",
    borderColor: "border-red-200",
  },

  Chicken: {
    icon: "fa-drumstick-bite",
    iconColor: "from-orange-500 to-amber-500",
    cardColor: "from-yellow-50 to-amber-50",
    borderColor: "border-yellow-200",
  },

  Dessert: {
    icon: "fa-cake-candles",
    iconColor: "from-pink-500 to-rose-500",
    cardColor: "from-pink-50 to-rose-50",
    borderColor: "border-pink-200",
  },

  Lamb: {
    icon: "fa-drumstick-bite",
    iconColor: "from-orange-500 to-yellow-500",
    cardColor: "from-orange-50 to-amber-50",
    borderColor: "border-orange-200",
  },

 Miscellaneous: {
    icon: "fa-bowl-rice", 
    iconColor: "from-gray-500 to-gray-500",
    cardColor: "from-slate-50 to-gray-100",
    borderColor: "border-slate-200",
  },

  Pasta: {
    icon: "fa-bowl-food", 
    iconColor: "from-yellow-500 to-amber-500",
    cardColor: "from-yellow-50 to-yellow-100",
    borderColor: "border-yellow-200",
  },

  Pork: {
    icon: "fa-bacon",
    iconColor: "from-red-500 to-pink-500",
    cardColor: "from-red-50 to-rose-50",
    borderColor: "border-red-200",
  },

  Seafood: {
    icon: "fa-fish",
    iconColor: "from-sky-500 to-blue-600",
    cardColor: "from-blue-100 to-blue-400",
    borderColor: "border-blue-200",
  },

  Side: {
    icon: "fa-plate-wheat",
    iconColor: "from-emerald-100 to-green-500",
    cardColor: "from-emerald-50 to-green-100",
    borderColor: "border-emerald-200",
  },

  Starter: {
    icon: "fa-utensils",
    iconColor: "from-cyan-500 to-teal-500",
    cardColor: "from-cyan-50 to-teal-100",
    borderColor: "border-cyan-200",
  },

  Vegan: {
    icon: "fa-leaf",
    iconColor: "from-emerald-500 to-green-500",
    cardColor: "from-emerald-50 to-green-100",
    borderColor: "border-emerald-200",
  },

  Vegetarian: {
    icon: "fa-seedling",
    iconColor: "from-lime-500 to-green-500",
    cardColor: "from-lime-50 to-green-100",
    borderColor: "border-lime-200",
  },

    Breakfast: {
    icon: "fa-bread-slice",
   iconColor: "from-cyan-500 to-teal-500",
    cardColor: "from-cyan-50 to-teal-100",
    borderColor: "border-cyan-200",
  },

    Goat: {
    icon: "fa-drumstick-bite",
      iconColor: "from-red-500 to-pink-500",
    cardColor: "from-red-50 to-red-100",
    borderColor: "border-red-200",
  },
};

const categoriesGrid = document.getElementById("categories-grid");

function displayCategories(categories) {
  let cartona = "";

  categories.forEach((category) => {

   const style = categoryStyles[category.name] || {
  icon: "fa-utensils",
  iconColor: "from-emerald-400 to-green-500",
  cardColor: "from-emerald-50 to-teal-50",
  borderColor: "border-emerald-200",
};

    cartona += `
     <div
  class="category-card bg-gradient-to-br ${style.cardColor} rounded-xl p-3 border ${style.borderColor} hover:shadow-md cursor-pointer transition-all group"
  data-category="${category.name}"
>
        <div class="flex items-center gap-2.5">

         <div
  class="text-white w-9 h-9 bg-gradient-to-br ${style.iconColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
>
  <i class="fa-solid ${style.icon}"></i>
</div>

          <div>
            <h3 class="text-sm font-bold text-gray-900">
              ${category.name}
            </h3>
          </div>

        </div>
      </div>
    `;
  });

  categoriesGrid.innerHTML = cartona;
   
}

async function getCategories() {
  try {
    const response = await fetch(`${BASE_URL}/meals/categories`);
    const data = await response.json();

    displayCategories(data.results);

  } catch (error) {
    console.error(error);
  }
}

getCategories();

categoriesGrid.addEventListener("click", function (e) {
  const card = e.target.closest(".category-card");

  if (!card) return;

  const category = card.dataset.category;

  getMealsByCategory(category);
});

async function getMealsByCategory(category) {
  try {
    const response = await fetch(
      `${BASE_URL}/meals/filter?category=${category}&page=1&limit=25`
    );

    const data = await response.json();

    displayMeals(data.results);

    updateRecipesCount(data.results.length, category);

  } catch (error) {
    console.error(error);
  }
}

// //////////////////
function updateRecipesCount(count, text = "") {
  if (text) {
    recipesCount.textContent = `Showing ${count} recipes for "${text}"`;
  } else {
    recipesCount.textContent = `Showing ${count} recipes`;
  }
}

// /////////////////////////////
const searchInput = document.getElementById("search-input");
async function searchMeals(query) {
  try {
    const response = await fetch(
      `${BASE_URL}/meals/search?q=${query}&page=1&limit=25`
    );

    const data = await response.json();

    displayMeals(data.results);

    updateRecipesCount(data.results.length, query);
  } catch (error) {
    console.log(error);
  }
}

let timeout;

searchInput.addEventListener("input", function (e) {
  clearTimeout(timeout);

  timeout = setTimeout(() => {
    const value = e.target.value.trim();

    if (value === "") {
      getMeals();
    } else {
      searchMeals(value);
    }
  }, 300);
});
// ////////////////////////////////
recipesGrid.addEventListener("click", function (e) {
  const card = e.target.closest(".recipe-card");

  if (!card) return;

  const mealId = card.dataset.mealId;

  window.location.href = `meal.html?id=${mealId}`;
});





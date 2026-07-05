const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

const container = document.getElementById("logged-items-list");
const clearBtn = document.getElementById("clear-foodlog");

let totalCalories = 0;
let totalProtein = 0;
let totalCarbs = 0;
let totalFat = 0;


if (foodLog.length === 0) {
  container.innerHTML = `
    <div class="text-center py-10">

      <div class="w-24 h-24 mx-auto mb-6   flex items-center justify-center">
        <i class="fa-solid fa-utensils text-4xl text-gray-300"></i>
      </div>

      <h3 class="text-2xl font-semibold text-gray-700 mb-2">
        No food logged today
      </h3>

      <p class="text-gray-500 mb-8">
        Start tracking your nutrition by logging meals or scanning products
      </p>

      <div class="flex justify-center gap-4">

        <a
          href="index.html"
          class="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold flex items-center gap-2"
        >
          <i class="fa-solid fa-plus"></i>
          Browse Recipes
        </a>

        <a
  id="scan-product-btn"
  href="#"
  class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center gap-2"
>
  <i class="fa-solid fa-barcode"></i>
  Scan Product
</a>

      </div>

    </div>
  `;
} else {
  let cartona = "";



  foodLog.forEach((meal) => {
    totalCalories += Number(meal.calories) || 0;
    totalProtein += Number(meal.protein) || 0;
    totalCarbs += Number(meal.carbs) || 0;
    totalFat += Number(meal.fat) || 0;

    cartona += `
      <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4">

        <div class="flex items-center gap-4">

          <img
            src="${meal.image}"
            class="w-16 h-16 rounded-xl object-cover"
          >

          <div>
            <h3 class="font-bold text-gray-900">${meal.name}</h3>

            <p class="text-sm text-gray-500">
              ${meal.servings} serving • ${meal.category}
            </p>

            <p class="text-xs text-gray-400">
              ${meal.time}
            </p>
          </div>

        </div>

        <div class="flex gap-4 text-sm">

          <div class="text-center">
            <p class="font-bold text-emerald-600">${meal.calories}</p>
            <span class="text-gray-500">kcal</span>
          </div>

          <div class="text-center">
            <p class="font-bold text-blue-600">${meal.protein}</p>
            <span class="text-gray-500">P</span>
          </div>

          <div class="text-center">
            <p class="font-bold text-amber-500">${meal.carbs}</p>
            <span class="text-gray-500">C</span>
          </div>

          <div class="text-center">
            <p class="font-bold text-purple-600">${meal.fat}</p>
            <span class="text-gray-500">F</span>
          </div>
            <button
    class="delete-meal text-red-500 hover:text-red-700 text-xl"
    data-index="${foodLog.indexOf(meal)}"
  >
    <i class="fa-solid fa-trash"></i>
  </button>

        </div>

      </div>
    `;
  });

  container.innerHTML = cartona;


  const deleteBtns = document.querySelectorAll(".delete-meal");

deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {

    const index = btn.dataset.index;

    foodLog.splice(index, 1);

    localStorage.setItem("foodLog", JSON.stringify(foodLog));

    location.reload();

  });
});

  // عدد الوجبات
  document.getElementById(
    "logged-count"
  ).textContent = `Logged Items (${foodLog.length})`;

  // النصوص
  document.getElementById(
    "calories-text"
  ).textContent = `${totalCalories} / 2000 kcal`;

  document.getElementById(
    "protein-text"
  ).textContent = `${totalProtein} / 50 g`;

  document.getElementById(
    "carbs-text"
  ).textContent = `${totalCarbs} / 250 g`;

  document.getElementById(
    "fat-text"
  ).textContent = `${totalFat} / 65 g`;

  // Progress Bars
  document.getElementById("calories-progress").style.width =
    Math.min((totalCalories / 2000) * 100, 100) + "%";

  document.getElementById("protein-progress").style.width =
    Math.min((totalProtein / 50) * 100, 100) + "%";

  document.getElementById("carbs-progress").style.width =
    Math.min((totalCarbs / 250) * 100, 100) + "%";

  document.getElementById("fat-progress").style.width =
    Math.min((totalFat / 65) * 100, 100) + "%";

  // إظهار زر Clear All
  clearBtn.style.display = "block";
}

// حذف كل الوجبات
clearBtn.addEventListener("click", () => {
  localStorage.removeItem("foodLog");
  location.reload();
});

// //////////////////////////////////////////////////
const today = new Date();

document.getElementById("foodlog-date").textContent =
  today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });


  // ////////////////////////////////////////////
  
const scanBtn = document.getElementById("scan-product-btn");
const loading = document.getElementById("app-loading-overlay");

if (scanBtn && loading) {
  scanBtn.addEventListener("click", (e) => {
    e.preventDefault();

    loading.classList.remove("hidden");
    loading.classList.add("flex");

    setTimeout(() => {
      window.location.href = "productScanner.html";
    }, 1000);
  });
}
const backBtn = document.getElementById("back-to-meals-btn");

backBtn.addEventListener("click", function () {
  window.location.href = "index.html";
});

const BASE_URL = "https://nutriplan-api.vercel.app/api";

const params = new URLSearchParams(window.location.search);

const mealId = params.get("id");


async function getMealDetails() {
  try {
    const response = await fetch(`${BASE_URL}/meals/${mealId}`);
    const data = await response.json();

    console.log(data.result);

    displayMeal(data.result);

  } catch (error) {
    console.log(error);
  }
}

getMealDetails();



let currentMeal = null;
function displayMeal(meal) {
  
  currentMeal = meal;
  document.getElementById("meal-image").src = meal.thumbnail;
  document.getElementById("meal-image").alt = meal.name;
  document.getElementById("meal-name").textContent = meal.name;
  document.getElementById("meal-category").textContent = meal.category;



  

  const mealArea = document.getElementById("meal-area");
  if (meal.area===true) {
 mealArea.textContent = meal.area;
 
} else {
  mealArea.style.display = "none";
}



const mealTags = document.getElementById("meal-tags");

if (meal.tags?.length >= 2) {
  mealTags.textContent = meal.tags[1];
} else if (meal.tags?.length === 1) {
  mealTags.textContent = meal.tags[0];
} else {
  mealTags.style.display = "none";
}


const ingredientsContainer = document.getElementById("ingredients-container");

document.getElementById("ingredients-count").textContent =
  `${meal.ingredients.length} items`;

let cartona = "";

meal.ingredients.forEach((item) => {
  cartona += `
    <div
      class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
    >
      <input
        type="checkbox"
        class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
      />

      <span class="text-gray-700">
        <span class="font-medium text-gray-900">
          ${item.measure}
        </span>
        ${item.ingredient}
      </span>
    </div>
  `;
});

ingredientsContainer.innerHTML = cartona;






const instructionsContainer = document.getElementById("instructions-container");

let instructionsCartona = "";

meal.instructions.forEach((instruction, index) => {
  instructionsCartona  += `
    <div
      class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
    >
      <div
        class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
      >
        ${index + 1}
      </div>

      <p class="text-gray-700 leading-relaxed pt-2">
        ${instruction}
      </p>
    </div>
  `;
});

instructionsContainer.innerHTML = instructionsCartona ;



const mealVideo = document.getElementById("meal-video");

if (meal.youtube) {
  mealVideo.src = meal.youtube.replace("watch?v=", "embed/");
} else {
  mealVideo.parentElement.parentElement.style.display = "none";
}



const logBtn = document.getElementById("log-meal-btn");
const modal = document.getElementById("meal-modal");

logBtn.onclick = () => {
  document.getElementById("modal-image").src = meal.thumbnail;
  document.getElementById("modal-name").textContent = meal.name;
  document.getElementById("modal-category").textContent = meal.category;

  document.getElementById("modal-calories").textContent = "--";
  document.getElementById("modal-protein").textContent = "--";
  document.getElementById("modal-carbs").textContent = "--";
  document.getElementById("modal-fat").textContent = "--";

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};


}


const logBtn = document.getElementById("log-meal-btn");
const modal = document.getElementById("meal-modal");
const modalContent = document.querySelector("#meal-modal > div");

// زرار Cancel
document.getElementById("cancel-btn").addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

// الضغط خارج المودال
modal.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

// منع غلقه عند الضغط داخله
modalContent.addEventListener("click", (e) => {
  e.stopPropagation();
});

// أزرار + و -
const servings = document.getElementById("servings");

document.getElementById("plus").addEventListener("click", () => {
  servings.value = (Number(servings.value) + 0.5).toFixed(1);
});

document.getElementById("minus").addEventListener("click", () => {
  if (Number(servings.value) > 0.5) {
    servings.value = (Number(servings.value) - 0.5).toFixed(1);
  }
});

// ///////////////////////////////////////////////////

document.getElementById("save-btn").addEventListener("click", () => {

  const servings = Number(document.getElementById("servings").value);

  const loggedMeal = {
    id: currentMeal.id,
    name: currentMeal.name,
    image: currentMeal.thumbnail,
    category: currentMeal.category,
    servings: servings,
    calories: "--",
    protein: "--",
    carbs: "--",
    fat: "--",
    
    date: new Date().toLocaleDateString(),

time: new Date().toLocaleTimeString([], {
  hour: "2-digit",
  minute: "2-digit",
}),
  };

  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

  foodLog.push(loggedMeal);

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  modal.classList.add("hidden");
  modal.classList.remove("flex");

  Swal.fire({
    title: "Success!",
    text: `"${currentMeal.name}" has been added to your Food Log.`,
    icon: "success",
    timer: 2000,
    showConfirmButton: false,
  });

});



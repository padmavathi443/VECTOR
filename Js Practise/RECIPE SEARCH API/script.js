const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const filterType = document.querySelector('.filterType');
const sortPrice = document.querySelector('.sortPrice');

let allMeals = [];

const fetchRecipes = async (query) => {
    recipeContainer.innerHTML = "";
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();
    allMeals = data.meals || [];
    displayMeals(allMeals);
};

const ingredientCount = (meal) => {
    let count = 0;
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) count++;
    }
    return count;
};

const displayMeals = (meals) => {
    recipeContainer.innerHTML = "";

    if (meals.length === 0) {
        recipeContainer.innerHTML = "<h2>No recipes found</h2>";
        return;
    }

    meals.forEach(meal => {
        const isVeg = meal.strCategory === "Vegetarian";

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${meal.strMealThumb}">
            <div class="card-body">
                <h3>${meal.strMeal}</h3>
                <p>Category: ${meal.strCategory}</p>
                <p>Estimated Price: ₹${ingredientCount(meal) * 50}</p>
                <span class="tag ${isVeg ? "veg" : "nonveg"}">
                    ${isVeg ? "Veg" : "Non-Veg"}
                </span>
            </div>
        `;

        recipeContainer.appendChild(card);
    });
};

searchBtn.addEventListener("click", () => {
    fetchRecipes(searchBox.value.trim());
});

filterType.addEventListener("change", () => {
    let filtered = allMeals;

    if (filterType.value === "veg") {
        filtered = allMeals.filter(m => m.strCategory === "Vegetarian");
    } else if (filterType.value === "nonveg") {
        filtered = allMeals.filter(m => m.strCategory !== "Vegetarian");
    }

    displayMeals(filtered);
});

sortPrice.addEventListener("change", () => {
    let sorted = [...allMeals];

    if (sortPrice.value === "low") {
        sorted.sort((a, b) => ingredientCount(a) - ingredientCount(b));
    } else if (sortPrice.value === "high") {
        sorted.sort((a, b) => ingredientCount(b) - ingredientCount(a));
    }

    displayMeals(sorted);
});

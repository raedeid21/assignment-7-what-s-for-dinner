

var recipeImage = document.getElementById("recipeImage");
var recipeName = document.getElementById("recipeName");
var recipeCategory = document.getElementById("recipeCategory");
var recipeDifficulty = document.getElementById("recipeDifficulty");
var recipeDescription = document.getElementById("recipeDescription");

var recipeRating = document.getElementById("recipeRating");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var servings = document.getElementById("servings");

var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var tipsList = document.getElementById("tipsList");

var calories = document.getElementById("calories");
var carbs = document.getElementById("carbs");
var fiber = document.getElementById("fiber");
var protein = document.getElementById("protein");
var fat = document.getElementById("fat");
var sodium = document.getElementById("sodium");

var changeBtn = document.getElementById("changeRecipe");


// ================================
// Recipes Data
// ================================

var recipes = [

    // Recipe 1: Carbonara
    {
        name: "Creamy Spaghetti Carbonara",
        category: "Italian",
        difficulty: "Easy",

        description: "A classic Italian pasta dish with eggs, cheese, and pancetta.",

        image: "What's For Dinner/imgi_2_photo-1612874742237-6526221588e3.jfif",

        rating: "4.8",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",

        ingredients: [
            "400g spaghetti pasta",
            "200g pancetta or guanciale",
            "3 large eggs",
            "100g Pecorino Romano cheese",
            "50g Parmesan cheese",
            "Freshly ground black pepper",
            "Salt for pasta water"
        ],

        instructions: [
            "Bring a large pot of salted water to boil.",
            "Cook spaghetti until al dente.",
            "Fry pancetta until crispy.",
            "Whisk eggs with Pecorino and Parmesan cheese.",
            "Mix pasta with pancetta and egg mixture.",
            "Serve immediately with extra cheese."
        ],

        nutrition: {
            calories: "520 kcal",
            carbs: "62g",
            fiber: "3g",
            protein: "28g",
            fat: "18g",
            sodium: "680mg"
        },

        tips: [
            "Use room temperature eggs for a smoother sauce.",
            "Work quickly when mixing eggs with hot pasta.",
            "Freshly grated cheese makes all the difference.",
            "Never add cream to authentic carbonara."
        ]
    },


    // Recipe 2: Chicken Burger
    {
        name: "Chicken Burger",
        category: "American",
        difficulty: "Medium",

        description: "A delicious crispy chicken burger with fresh vegetables and sauce.",

        image: "What's For Dinner/ميكسيكانو_فرخه_637666992799229268.jpg",

        rating: "4.7",
        prepTime: "20 min",
        cookTime: "15 min",
        servings: "2 people",

        ingredients: [
            "2 chicken breasts",
            "2 burger buns",
            "Lettuce leaves",
            "1 tomato",
            "2 cheese slices",
            "Mayonnaise",
            "Salt and black pepper"
        ],

        instructions: [
            "Season chicken breasts with salt and pepper.",
            "Cook chicken in a pan until fully cooked.",
            "Toast the burger buns.",
            "Add mayonnaise to the buns.",
            "Add lettuce, tomato, chicken and cheese.",
            "Serve your delicious chicken burger."
        ],

        nutrition: {
            calories: "520 kcal",
            carbs: "48g",
            fiber: "4g",
            protein: "35g",
            fat: "22g",
            sodium: "720mg"
        },

        tips: [
            "Use fresh chicken breasts.",
            "Toast the buns before serving.",
            "Add your favorite burger sauce.",
            "Do not overcook the chicken."
        ]
    },


    // Recipe 3: Chicken Curry
    {
        name: "Chicken Curry",
        category: "Indian",
        difficulty: "Easy",

        description: "A creamy and flavorful Indian chicken curry with aromatic spices.",

         image: "What's For Dinner/images.jfif",

        rating: "4.9",
        prepTime: "15 min",
        cookTime: "30 min",
        servings: "3 people",

        ingredients: [
            "500g chicken breast",
            "1 onion",
            "2 tomatoes",
            "2 garlic cloves",
            "1 cup coconut milk",
            "2 tablespoons curry powder",
            "Salt and pepper"
        ],

        instructions: [
            "Cut chicken into small pieces.",
            "Chop onion, garlic and tomatoes.",
            "Cook onion and garlic in a pan.",
            "Add chicken and curry powder.",
            "Pour coconut milk and simmer for 20 minutes.",
            "Serve with rice."
        ],

        nutrition: {
            calories: "410 kcal",
            carbs: "18g",
            fiber: "3g",
            protein: "38g",
            fat: "21g",
            sodium: "590mg"
        },

        tips: [
            "Use fresh curry spices.",
            "Cook the onions until golden.",
            "Add coconut milk for a creamy texture.",
            "Serve with basmati rice."
        ]
    },


    // Recipe 4: Grilled Salmon
    {
        name: "Grilled Salmon",
        category: "Healthy",
        difficulty: "Easy",

        description: "Fresh grilled salmon with lemon, herbs and healthy ingredients.",

        image: "What's For Dinner/images (1).jfif",

        rating: "4.9",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",

        ingredients: [
            "2 salmon fillets",
            "1 lemon",
            "2 garlic cloves",
            "Olive oil",
            "Fresh parsley",
            "Black pepper",
            "Salt"
        ],

        instructions: [
            "Season salmon with salt and pepper.",
            "Add lemon juice and olive oil.",
            "Heat a grill pan.",
            "Grill salmon for 5-7 minutes per side.",
            "Add fresh parsley.",
            "Serve with lemon slices."
        ],

        nutrition: {
            calories: "360 kcal",
            carbs: "5g",
            fiber: "1g",
            protein: "40g",
            fat: "20g",
            sodium: "450mg"
        },

        tips: [
            "Choose fresh salmon fillets.",
            "Do not overcook the salmon.",
            "Add fresh lemon juice before serving.",
            "Serve with grilled vegetables."
        ]
    },


    // Recipe 5: Beef Steak
    {
        name: "Beef Steak",
        category: "American",
        difficulty: "Hard",

        description: "Juicy grilled beef steak seasoned with garlic and fresh herbs.",

        image: "What's For Dinner/pan-fried-steak-1472-2.jpg",

        rating: "4.8",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "2 people",

        ingredients: [
            "2 beef steaks",
            "2 garlic cloves",
            "2 tablespoons butter",
            "Fresh rosemary",
            "Olive oil",
            "Salt",
            "Black pepper"
        ],

        instructions: [
            "Remove steak from refrigerator before cooking.",
            "Season both sides with salt and pepper.",
            "Heat olive oil in a skillet.",
            "Cook steak on both sides.",
            "Add butter, garlic and rosemary.",
            "Let steak rest before serving."
        ],

        nutrition: {
            calories: "580 kcal",
            carbs: "2g",
            fiber: "0g",
            protein: "48g",
            fat: "42g",
            sodium: "620mg"
        },

        tips: [
            "Let steak reach room temperature before cooking.",
            "Use a hot skillet for a good crust.",
            "Let the steak rest before cutting.",
            "Use fresh rosemary and garlic."
        ]
    }

];


// ================================
// Current Recipe
// ================================

var currentRecipe = 0;


// ================================
// Display Recipe Function
// ================================

function displayRecipe(recipe) {

    // Basic Information

    recipeImage.src = recipe.image;
    recipeImage.alt = recipe.name;

    recipeName.textContent = recipe.name;
    recipeCategory.textContent = recipe.category;
    recipeDifficulty.textContent = recipe.difficulty;

    recipeDescription.textContent = recipe.description;


    // Rating and Time

    recipeRating.textContent = recipe.rating;
    prepTime.textContent = recipe.prepTime;
    cookTime.textContent = recipe.cookTime;
    servings.textContent = recipe.servings;


    // Ingredients

    ingredientsList.innerHTML = "";

    for (var i = 0; i < recipe.ingredients.length; i++) {

        ingredientsList.innerHTML += `
            <li class="m-3">
                <span class="ss">${i + 1}</span>
                ${recipe.ingredients[i]}
            </li>
        `;

    }


    // Instructions

    instructionsList.innerHTML = "";

    for (var i = 0; i < recipe.instructions.length; i++) {

        instructionsList.innerHTML += `
            <li class="m-3">
                <div class="d-flex align-items-start">
                    <span>${i + 1}</span>
                    <p>${recipe.instructions[i]}</p>
                </div>
            </li>
        `;

    }


    // Nutrition

    calories.textContent = recipe.nutrition.calories;
    carbs.textContent = recipe.nutrition.carbs;
    fiber.textContent = recipe.nutrition.fiber;
    protein.textContent = recipe.nutrition.protein;
    fat.textContent = recipe.nutrition.fat;
    sodium.textContent = recipe.nutrition.sodium;


    // Chef's Tips

    tipsList.innerHTML = "";

    for (var i = 0; i < recipe.tips.length; i++) {

        tipsList.innerHTML += `
            <div class="d-flex iii align-items-center">
                <span>
                    <i class="fa-solid fa-check"></i>
                </span>

                <p class="ms-3">${recipe.tips[i]}</p>
            </div>
        `;

    }

}


// ================================
// Change Recipe Function
// ================================

function changeRecipe() {

    var randomRecipe = Math.floor(Math.random() * recipes.length);

    while (randomRecipe === currentRecipe) {

        randomRecipe = Math.floor(Math.random() * recipes.length);

    }

    currentRecipe = randomRecipe;

    displayRecipe(recipes[currentRecipe]);

}


// ================================
// Button Event
// ================================

changeBtn.addEventListener("click", changeRecipe);

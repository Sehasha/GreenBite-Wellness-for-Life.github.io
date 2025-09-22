// Simplified Recipe JavaScript that WILL work

// Recipe data
const recipes = [
    {
    id: 1,
    title: "Creamy Pasta with Basil & Chives",
    category: "Lunch",
    image: "pasta.jpg",
    description: "A lighter, healthier take on creamy pasta — using whole-grain pasta, Greek yogurt, fresh basil, and chives for flavor without excess fat.",
    prepTime: "25 mins",
    servings: "2",
    difficulty: "Medium",
    ingredients: [
        "150g whole-grain pasta",
        "1/2 cup Greek yogurt (low-fat)",
        "1/4 cup grated Parmesan cheese",
        "1 tbsp olive oil",
        "2 cloves garlic (minced)",
        "1/2 cup cherry tomatoes (halved, optional)",
        "2 tbsp fresh basil (chopped)",
        "2 tbsp fresh chives (chopped)",
        "Salt & pepper to taste",
        "Optional: a squeeze of lemon juice for brightness"
    ],
    instructions: [
        "Cook pasta according to package instructions until al dente. Drain and set aside.",
        "Heat olive oil in a pan over medium heat, sauté garlic until fragrant.",
        "Add cherry tomatoes and cook for 2-3 minutes until slightly softened.",
        "Reduce heat to low and stir in Greek yogurt and Parmesan, mixing until creamy.",
        "Add cooked pasta to the pan and toss to coat evenly.",
        "Season with salt, pepper, and optional lemon juice.",
        "Remove from heat and fold in fresh basil and chives before serving."
    ],
    nutrition: { calories: 320, protein: 18, carbs: 42, fat: 10, fiber: 6, sugar: 5, sodium: 280 }

    },
    {
    id: 2,
    title: "Pink Berry Smoothie",
    category: "Smoothie",
    image: "berry smoothie.jpg",
    description: "A vibrant and refreshing pink smoothie made with a blend of berries, yogurt, and a touch of honey — perfect for breakfast or a healthy snack.",
    prepTime: "5 mins",
    servings: "1",
    difficulty: "Easy",
    ingredients: [
        "1/2 cup strawberries",
        "1/2 cup raspberries",
        "1/2 cup Greek yogurt",
        "1/2 cup milk (dairy or plant-based)",
        "1 tbsp honey or maple syrup (optional)",
        "Ice cubes as needed"
    ],
    instructions: [
        "Add strawberries, raspberries, yogurt, milk, and honey into a blender.",
        "Blend until smooth and creamy.",
        "Add ice cubes and blend again if you want a chilled smoothie.",
        "Pour into a glass and serve immediately."
    ],
    nutrition: { calories: 180, protein: 7, carbs: 30, fat: 3, fiber: 5, sugar: 20, sodium: 60 }

    },
    {
    id: 3,
    title: "Protein Energy Balls",
    category: "Snack",
    image: "energy balls.jpg",
    description: "Nutritious and delicious protein-packed energy balls made with oats, nuts, and natural sweeteners — perfect for a quick snack or pre-workout boost.",
    prepTime: "15 mins",
    servings: "8 balls",
    difficulty: "Easy",
    ingredients: [
        "1 cup rolled oats",
        "1/2 cup peanut butter or almond butter",
        "1/4 cup honey or maple syrup",
        "1/4 cup chopped nuts (almonds, walnuts, or pecans)",
        "2 tbsp protein powder (optional)",
        "1/4 cup dark chocolate chips or dried fruits",
        "1 tsp vanilla extract",
        "Pinch of salt"
    ],
    instructions: [
        "In a large bowl, mix oats, protein powder, chopped nuts, and salt.",
        "Add peanut butter, honey, and vanilla extract; stir until fully combined.",
        "Fold in chocolate chips or dried fruits.",
        "Roll the mixture into small bite-sized balls (about 1–1.5 inches).",
        "Place balls on a tray and refrigerate for at least 30 minutes to firm up.",
        "Store in an airtight container in the fridge for up to a week."
    ],
    nutrition: { calories: 120, protein: 5, carbs: 15, fat: 6, fiber: 3, sugar: 8, sodium: 45 }
    },
    {
    id: 4,
    title: "Fresh Vegetable Salad with Wheat Bread",
    category: "Salad",
    image: "salad.jpg",
    description: "A crisp and colorful vegetable salad served with a slice of wholesome wheat bread — light, refreshing, and nutritious.",
    prepTime: "10 mins",
    servings: "1",
    difficulty: "Easy",
    ingredients: [
        "1 cup mixed salad greens (lettuce, spinach, arugula)",
        "1/2 cucumber (sliced)",
        "1 small tomato (diced)",
        "1/4 red bell pepper (sliced)",
        "1/4 carrot (grated)",
        "1 slice whole wheat bread (toasted or fresh)",
        "1 tsp olive oil",
        "1 tsp lemon juice or balsamic vinegar",
        "Salt & pepper to taste",
        "Optional: seeds or nuts for garnish"
    ],
    instructions: [
        "In a bowl, combine salad greens, cucumber, tomato, bell pepper, and carrot.",
        "Drizzle olive oil and lemon juice (or vinegar) over the vegetables.",
        "Season with salt and pepper, toss gently.",
        "Serve the salad with a slice of wheat bread on the side.",
        "Optional: sprinkle seeds or nuts on top for extra crunch."
    ],
    nutrition: { calories: 180, protein: 5, carbs: 28, fat: 6, fiber: 7, sugar: 5, sodium: 120 }

    },
    {
       
    id: 5,
    title: "Beetroot Soup with Spring Onion",
    category: "Dinner",
    image: "beetroot soup.jpg",
    description: "A vibrant and healthy beetroot soup garnished with fresh spring onions — earthy, slightly sweet, and full of nutrients.",
    prepTime: "30 mins",
    servings: "2",
    difficulty: "Easy",
    ingredients: [
        "2 medium beetroots (peeled and diced)",
        "1 small potato (optional, for creaminess)",
        "1 small onion (chopped)",
        "1 clove garlic (minced)",
        "2 cups vegetable broth or water",
        "1 tbsp olive oil",
        "Salt & pepper to taste",
        "2 spring onions (chopped for garnish)",
        "Optional: a dash of lemon juice or yogurt"
    ],
    instructions: [
        "Heat olive oil in a pot and sauté onion and garlic until fragrant.",
        "Add diced beetroots (and potato, if using) and sauté for 2–3 minutes.",
        "Pour in vegetable broth, bring to a boil, then simmer until vegetables are tender, about 20 minutes.",
        "Blend the soup until smooth using a hand blender or in batches in a blender.",
        "Season with salt, pepper, and optional lemon juice.",
        "Serve hot, garnished with chopped spring onions."
    ],
    nutrition: { calories: 140, protein: 3, carbs: 28, fat: 3, fiber: 5, sugar: 12, sodium: 250 }
},

    {
    id: 6,
    title: "Green Apple & Gherkin Refresher",
    category: "Smoothie",
    image: "Green juice.jpg",
    description: "A unique and refreshing drink blending the tartness of green apple with the savory twist of gherkin — perfect for a cooling pick-me-up.",
    prepTime: "5 mins",
    servings: "1",
    difficulty: "Easy",
    ingredients: [
        "1 medium green apple (peeled and chopped)",
        "1 small gherkin (sliced)",
        "1 cup cold water or sparkling water",
        "1 tsp honey or agave syrup (optional)",
        "Ice cubes",
        "Mint leaves for garnish (optional)"
    ],
    instructions: [
        "Add chopped green apple and sliced gherkin to a blender.",
        "Pour in cold water or sparkling water and blend until smooth.",
        "Taste and add honey or agave syrup if desired.",
        "Strain if you prefer a smoother drink.",
        "Serve over ice cubes and garnish with mint leaves."
    ],
    nutrition: { calories: 85, protein: 0.5, carbs: 22, fat: 0.2, fiber: 3, sugar: 18, sodium: 55 }

    },
    {
    id: 7,
    title: "Spaghetti with Prawns & Veggies",
    category: "Dinner",
    image: "sphagetti.jpg",
    description: "Delicious spaghetti tossed with succulent prawns, sautéed red capsicum, tender cabbage, and finished with a sprinkle of sesame seeds.",
    prepTime: "30 mins",
    servings: "2",
    difficulty: "Medium",
    ingredients: [
        "150g spaghetti",
        "200g prawns (peeled and deveined)",
        "1/2 red capsicum (sliced)",
        "1/2 cup small cabbage pieces (lightly cooked)",
        "1 tbsp olive oil",
        "2 cloves garlic (minced)",
        "1 tsp soy sauce",
        "1/2 tsp chili flakes (optional)",
        "1 tsp sesame seeds",
        "Salt & pepper to taste"
    ],
    instructions: [
        "Cook spaghetti according to package instructions, drain and set aside.",
        "Heat olive oil in a pan over medium heat and sauté garlic until fragrant.",
        "Add prawns and cook until pink and cooked through, about 3–4 minutes.",
        "Add sliced red capsicum and lightly cooked cabbage; sauté for another 2–3 minutes.",
        "Toss in the cooked spaghetti and soy sauce, mixing well. Season with salt, pepper, and optional chili flakes.",
        "Serve on plates and sprinkle sesame seeds on top."
    ],
    nutrition: { calories: 450, protein: 28, carbs: 55, fat: 15, fiber: 6, sugar: 6, sodium: 480 }

    },
    {
    id: 8,
    title: "Rice Bowl with Zucchini & Soft-Boiled Egg",
    category: "Lunch",
    image: "Egg rice.jpg",
    description: "A wholesome rice bowl topped with tender zucchini, a soft-boiled egg, and fresh parsley — simple, nutritious, and flavorful.",
    prepTime: "20 mins",
    servings: "1",
    difficulty: "Medium",
    ingredients: [
        "1 cup cooked rice (white, brown, or jasmine)",
        "1 small zucchini (sliced and lightly sautéed)",
        "1 soft-boiled egg",
        "1 tbsp olive oil",
        "Salt & pepper to taste",
        "2 tsp fresh parsley (chopped)",
        "Optional: a drizzle of soy sauce or sesame oil"
    ],
    instructions: [
        "Cook rice according to package instructions.",
        "Soft-boil the egg: simmer for 6–7 minutes, then cool in ice water and peel.",
        "Heat olive oil in a pan and sauté zucchini slices until tender; season with salt and pepper.",
        "Place cooked rice in a bowl, top with sautéed zucchini and the soft-boiled egg.",
        "Garnish with chopped parsley and drizzle with optional soy sauce or sesame oil.",
        "Serve immediately."
    ],
    nutrition: { calories: 310, protein: 12, carbs: 45, fat: 10, fiber: 4, sugar: 3, sodium: 150 }


    },
    {
    id: 9,
    title: "Garlic Chicken with Tomatoes & Greens",
    category: "Dinner",
    image: "Garlic chicken.jpg",
    description: "Juicy pan-seared chicken served with sautéed cherry tomatoes and fresh leafy greens for a healthy, flavorful meal.",
    prepTime: "25 mins",
    servings: "2",
    difficulty: "Medium",
    ingredients: [
        "2 chicken breasts",
        "1 cup cherry tomatoes (halved)",
        "1 cup fresh greens (spinach, arugula, or kale)",
        "2 tbsp olive oil",
        "2 cloves garlic (minced)",
        "1/2 tsp dried oregano",
        "1/2 tsp paprika",
        "Salt & pepper to taste",
        "Optional: lemon wedges for serving"
    ],
    instructions: [
        "Season chicken breasts with salt, pepper, paprika, and oregano.",
        "Heat olive oil in a skillet over medium-high heat.",
        "Cook chicken breasts 5–6 minutes per side until golden and cooked through.",
        "Remove chicken and set aside. In the same pan, sauté garlic until fragrant.",
        "Add cherry tomatoes and cook until softened.",
        "Stir in fresh greens and cook briefly until just wilted.",
        "Serve chicken topped with tomatoes and greens. Add lemon wedges if desired."
    ],
    nutrition: { calories: 360, protein: 35, carbs: 10, fat: 20, fiber: 3, sugar: 6, sodium: 410 }


    },
    {
        id: 10,
        title: "Crispy Bacon on Toast",
        category: "Breakfast",
        image: "Bacon with bread.jpg",
        description: "A simple yet satisfying classic — crispy bacon served on a slice of toasted bread.",
        prepTime: "10 mins",
        servings: "1",
        difficulty: "Easy",
        ingredients: [
           "1 slice whole-grain or white bread",
        "2–3 strips bacon",
        "1 tsp butter (optional)",
        "Pinch of black pepper"
        ],
        instructions: [
           "Toast the bread slice until golden brown.",
        "In a skillet, cook the bacon over medium heat until crispy.",
        "Optional: spread a thin layer of butter on the toast.",
        "Place crispy bacon strips on top of the toast.",
        "Sprinkle with black pepper and serve warm."
        ],
        nutrition: {calories: 290, protein: 12, carbs: 20, fat: 18, fiber: 2, sugar: 2, sodium: 480 }
    },
    {
        id: 11,
        title: "Oatmeal Pecan Waffles",
        category: "Breakfast",
        image: "Oatmeal Pecan Waffles.jpeg",
        description: "Crispy oatmeal pecan waffles topped with fresh berries, banana slices, crunchy nuts, and a dusting of powdered sugar.",
        prepTime: "20 mins",
        servings: "4",
        difficulty: "Medium",
        ingredients: [
            "1 cup rolled oats",
        "1 cup all-purpose flour",
        "1/2 cup chopped pecans",
        "2 tbsp sugar",
        "1 tbsp baking powder",
        "1/2 tsp cinnamon",
        "1/4 tsp salt",
        "2 large eggs",
        "1 1/2 cups milk (dairy or almond)",
        "1/4 cup melted butter or coconut oil",
        "1 tsp vanilla extract",
        "1/2 cup blueberries",
        "1/2 cup red berries (raspberries or strawberries)",
        "1 banana (sliced)",
        "2 tbsp mixed nuts (walnuts, almonds, or hazelnuts)",
        "1 tbsp powdered sugar for dusting"
        ],
        instructions: [
           "Preheat waffle iron and lightly grease with oil or cooking spray.",
        "Blend oats into a fine flour, then mix with all-purpose flour, pecans, sugar, baking powder, cinnamon, and salt.",
        "In another bowl, whisk eggs, milk, melted butter, and vanilla extract.",
        "Combine wet and dry ingredients until just mixed (do not overmix).",
        "Pour batter into the waffle iron and cook until golden brown and crisp.",
        "Top waffles with blueberries, red berries, banana slices, mixed nuts, and a dusting of powdered sugar.",
        "Serve warm with optional maple syrup."
        ],
        nutrition: {  calories: 420, protein: 11, carbs: 55, fat: 18, fiber: 7, sugar: 16, sodium: 270  }
    },
    {
        id: 12,
        title: "Avacado & Egg Pastry",
        category: "Breakfast",
        image:"flaky butter pastry.jpg" ,
        description: "A wholesome pastry topped with creamy avocado, sliced boiled eggs, peas, and a dash of pepper.",
        prepTime: "8–12 mins",
        servings: "1",
        difficulty: "Easy",
        ingredients: [
        "1 slice whole-grain brown bread or pastry base",
        "1/2 ripe avocado (sliced)",
        "1 boiled egg (sliced)",
        "2 tbsp green peas (steamed)",
        "1/2 tsp black pepper",
        "Pinch of sea salt"
        ],
        instructions: [
         "Toast or lightly warm the brown bread or pastry base.",
        "Arrange avocado slices evenly on the base.",
        "Place sliced boiled egg on top of the avocado.",
        "Sprinkle peas over the egg slices.",
        "Season with black pepper and sea salt.",
        "Serve immediately while fresh.",
        "Peel carefully and serve with a pinch of salt."
        ],
        nutrition: { calories: 320, protein: 14, carbs: 28, fat: 18, fiber: 8, sugar: 3, sodium: 190}
    }
];

console.log("Recipe loaded! Recipes:", recipes.length);

// Global variable to track current recipe
let currentRecipe = null;

// Wait for page to fully load
document.addEventListener('DOMContentLoaded', function() 
{
    console.log("DOM loaded, initializing recipe page...");
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Show recipes immediately
    showRecipes();
    
    // Set up search and filters
    setupSearchAndFilters();
    
    // Setup modal
    setupModal();
    
    // Setup save and print buttons
    setupRecipeActions();
    
    // Setup newsletter
    setupNewsletter();
    
    console.log("Recipe page initialization complete!");
});

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            hamburger.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
                hamburger.classList.remove('active');
            });
        });
    }
}

function showRecipes() {
    const container = document.getElementById('recipeCards');
    if (!container) return;

    const recipesHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="openModal(${recipe.id})">
            <img src="${recipe.image}" alt="${recipe.title}" onerror="this.src='https://via.placeholder.com/400x300?text=Recipe+Image'">
            <div class="recipe-card-content">
                <div class="category">${getCategoryIcon(recipe.category)} ${recipe.category}</div>
                <h3>${recipe.title}</h3>
                <p class="description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span>⏱ ${recipe.prepTime}</span>
                    <span>👥 ${recipe.servings}</span>
                    <span>📊 ${recipe.difficulty}</span>
                </div>
            </div>
        </div>
    `).join('');

    container.innerHTML = recipesHTML;

    // Setup animations AFTER cards exist
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    document.querySelectorAll('.recipe-card').forEach(card => observer.observe(card));

    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) resultsCount.textContent = `Showing all ${recipes.length} recipes`;
}

function getCategoryIcon(category) {
    const icons = {
        'Breakfast': '🌅',
        'Lunch': '🥗', 
        'Dinner': '🍽',
        'Snack': '🥜',
        'Smoothie': '🥤',
        'Salad': '🥬'
    };
    return icons[category] || '🍽';
}

function setupSearchAndFilters() {
    const searchBox = document.getElementById('searchBox');
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (searchBox) {
        searchBox.addEventListener('input', filterRecipes);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterRecipes);
    }
}

function filterRecipes() {
    const searchTerm = document.getElementById('searchBox')?.value.toLowerCase() || '';
    const selectedCategory = document.getElementById('categoryFilter')?.value || 'all';
    
    const filtered = recipes.filter(recipe => {
        const matchesSearch = searchTerm === '' || 
            recipe.title.toLowerCase().includes(searchTerm) ||
            recipe.description.toLowerCase().includes(searchTerm);
        
        const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    displayFilteredRecipes(filtered);
}

function displayFilteredRecipes(filteredRecipes) {
    const container = document.getElementById('recipeCards');
    const noResults = document.getElementById('noResults');
    const resultsCount = document.getElementById('resultsCount');
    
    if (filteredRecipes.length === 0) {
        container.innerHTML = '';
        if (noResults) noResults.style.display = 'block';
        if (resultsCount) resultsCount.textContent = 'No recipes found';
        return;
    }
    
    if (noResults) noResults.style.display = 'none';
    
    const recipesHTML = filteredRecipes.map(recipe => `
        <div class="recipe-card" onclick="openModal(${recipe.id})">
            <img src="${recipe.image}" alt="${recipe.title}" onerror="this.src='https://via.placeholder.com/400x300?text=Recipe+Image'">
            <div class="recipe-card-content">
                <div class="category">${getCategoryIcon(recipe.category)} ${recipe.category}</div>
                <h3>${recipe.title}</h3>
                <p class="description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span>⏱ ${recipe.prepTime}</span>
                    <span>👥 ${recipe.servings}</span>
                    <span>📊 ${recipe.difficulty}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = recipesHTML;
    
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filteredRecipes.length} of ${recipes.length} recipes`;
    }
}

function setupModal() {
    const modal = document.getElementById('recipeModal');
    const closeBtn = document.getElementById('closeModal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal && modal.style.display === 'block') {
            closeModal();
        }
    });
}

function openModal(recipeId) {
    console.log("Opening modal for recipe:", recipeId);
    const recipe = recipes.find(r => r.id === recipeId);
    const modal = document.getElementById('recipeModal');
    
    if (!recipe || !modal) return;
    
    // Store current recipe for save/print functions
    currentRecipe = recipe;
    
    // Populate modal content
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('recipeCategory').textContent = `${getCategoryIcon(recipe.category)} ${recipe.category}`;
    document.getElementById('prepTime').textContent = recipe.prepTime;
    document.getElementById('servings').textContent = recipe.servings;
    document.getElementById('difficulty').textContent = recipe.difficulty;
    
    // Populate ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('');
    
    // Populate instructions
    const instructionsList = document.getElementById('instructionsList');
    instructionsList.innerHTML = recipe.instructions.map(instruction => `<li>${instruction}</li>`).join('');
    
    // Populate nutrition
    document.getElementById('calories').textContent = recipe.nutrition.calories;
    document.getElementById('protein').textContent = recipe.nutrition.protein;
    document.getElementById('carbs').textContent = recipe.nutrition.carbs;
    document.getElementById('fat').textContent = recipe.nutrition.fat;
    document.getElementById('fiber').textContent = recipe.nutrition.fiber;
    document.getElementById('sugar').textContent = recipe.nutrition.sugar;
    document.getElementById('sodium').textContent = recipe.nutrition.sodium;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('recipeModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// FIXED: Save and Print Recipe functionality
function setupRecipeActions() {
    const saveBtn = document.getElementById('saveRecipe');
    const printBtn = document.getElementById('printRecipe');
    
    if (saveBtn) {
        saveBtn.addEventListener('click', saveRecipe);
    }
    
    if (printBtn) {
        printBtn.addEventListener('click', printRecipe);
    }
}

function saveRecipe() {
    if (!currentRecipe) {
        alert('No recipe selected to save!');
        return;
    }
    
    try {
        // Get existing saved recipes
        let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
        
        // Check if recipe is already saved
        const isAlreadySaved = savedRecipes.some(recipe => recipe.id === currentRecipe.id);
        
        if (!isAlreadySaved) {
            savedRecipes.push({
                ...currentRecipe,
                savedAt: new Date().toISOString()
            });
            localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
            showSuccessMessage('Recipe saved successfully!');
        } else {
            showSuccessMessage('Recipe is already saved!');
        }
    } catch (e) {
        // Fallback: download as text file
        downloadRecipeAsText();
    }
}

function downloadRecipeAsText() {
    if (!currentRecipe) return;
    
    let text = `Recipe: ${currentRecipe.title}\n`;
    text += `Category: ${currentRecipe.category}\n`;
    text += `Prep Time: ${currentRecipe.prepTime}\n`;
    text += `Servings: ${currentRecipe.servings}\n`;
    text += `Difficulty: ${currentRecipe.difficulty}\n\n`;
    
    text += `Ingredients:\n`;
    currentRecipe.ingredients.forEach(ingredient => {
        text += `- ${ingredient}\n`;
    });
    
    text += `\nInstructions:\n`;
    currentRecipe.instructions.forEach((instruction, index) => {
        text += `${index + 1}. ${instruction}\n`;
    });
    
    text += `\nNutrition Information:\n`;
    text += `Calories: ${currentRecipe.nutrition.calories}\n`;
    text += `Protein: ${currentRecipe.nutrition.protein}g\n`;
    text += `Carbohydrates: ${currentRecipe.nutrition.carbs}g\n`;
    text += `Fat: ${currentRecipe.nutrition.fat}g\n`;
    text += `Fiber: ${currentRecipe.nutrition.fiber}g\n`;
    text += `Sugar: ${currentRecipe.nutrition.sugar}g\n`;
    text += `Sodium: ${currentRecipe.nutrition.sodium}mg\n`;
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentRecipe.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showSuccessMessage('Recipe downloaded as text file!');
}

function printRecipe() {
    if (!currentRecipe) {
        alert('No recipe selected to print!');
        return;
    }
    
    const printWindow = window.open('', '_blank');
    const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Print Recipe - ${currentRecipe.title}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                .recipe-header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #4CAF50; padding-bottom: 20px; }
                .recipe-meta { display: flex; justify-content: space-around; margin: 20px 0; background: #f5f5f5; padding: 15px; border-radius: 8px; }
                .ingredients, .instructions { margin: 20px 0; }
                .ingredients h3, .instructions h3 { color: #4CAF50; border-bottom: 1px solid #4CAF50; padding-bottom: 5px; }
                .ingredients ul { columns: 2; }
                .instructions ol li { margin-bottom: 8px; }
                .nutrition { margin: 20px 0; background: #f9f9f9; padding: 15px; border-radius: 8px; }
                .nutrition-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; text-align: center; }
                .nutrition-item { background: white; padding: 10px; border-radius: 5px; }
                @media print { body { margin: 0; } }
            </style>
        </head>
        <body>
            <div class="recipe-header">
                <h1>${currentRecipe.title}</h1>
                <p><strong>Category:</strong> ${currentRecipe.category} | <strong>Description:</strong> ${currentRecipe.description}</p>
            </div>
            
            <div class="recipe-meta">
                <div><strong>Prep Time:</strong> ${currentRecipe.prepTime}</div>
                <div><strong>Servings:</strong> ${currentRecipe.servings}</div>
                <div><strong>Difficulty:</strong> ${currentRecipe.difficulty}</div>
            </div>
            
            <div class="ingredients">
                <h3>Ingredients</h3>
                <ul>
                    ${currentRecipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                </ul>
            </div>
            
            <div class="instructions">
                <h3>Instructions</h3>
                <ol>
                    ${currentRecipe.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                </ol>
            </div>
            
            <div class="nutrition">
                <h3>Nutrition Information</h3>
                <div class="nutrition-grid">
                    <div class="nutrition-item"><strong>Calories</strong><br>${currentRecipe.nutrition.calories}</div>
                    <div class="nutrition-item"><strong>Protein</strong><br>${currentRecipe.nutrition.protein}g</div>
                    <div class="nutrition-item"><strong>Carbs</strong><br>${currentRecipe.nutrition.carbs}g</div>
                    <div class="nutrition-item"><strong>Fat</strong><br>${currentRecipe.nutrition.fat}g</div>
                    <div class="nutrition-item"><strong>Fiber</strong><br>${currentRecipe.nutrition.fiber}g</div>
                    <div class="nutrition-item"><strong>Sugar</strong><br>${currentRecipe.nutrition.sugar}g</div>
                    <div class="nutrition-item"><strong>Sodium</strong><br>${currentRecipe.nutrition.sodium}mg</div>
                </div>
            </div>
            
            <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #666;">
                <p>Recipe from GreenBite | Printed on ${new Date().toLocaleDateString()}</p>
            </div>
        </body>
        </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    
    // Small delay to ensure content loads before printing
    setTimeout(() => {
        printWindow.print();
    }, 500);
}

// FIXED: Newsletter subscription with proper storage and duplicate check
function setupNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = document.getElementById('email');
            const email = emailInput.value.trim();
            
            if (email) {
                try {
                    // Get existing subscribed emails
                    let subscribedEmails = JSON.parse(localStorage.getItem('subscribedEmails') || '[]');
                    
                    // Check if email is already subscribed
                    if (subscribedEmails.includes(email)) {
                        showSuccessMessage('You are already subscribed to our newsletter!');
                    } else {
                        // Add new email
                        subscribedEmails.push(email);
                        localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
                        showSuccessMessage('Thank you for subscribing to our newsletter!');
                    }
                    
                    emailInput.value = '';
                } catch (e) {
                    // Fallback when localStorage is not available
                    showSuccessMessage('Thank you for subscribing to our newsletter!');
                    emailInput.value = '';
                }
            }
        });
    }
}

// Success message function
function showSuccessMessage(message = 'Success!') {
    // Remove existing success message if any
    const existingMsg = document.getElementById('temp-success-msg');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    // Create new success message
    const successDiv = document.createElement('div');
    successDiv.id = 'temp-success-msg';
    successDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
        z-index: 3000;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => successDiv.remove(), 300);
        }
    }, 3000);
}

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
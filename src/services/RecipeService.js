class RecipeService {
    constructor() {
        this.baseURL = "https://www.themealdb.com/api/json/v1/1";
        this.cache = new Map();
    }

    async searchByIngredient(ingredient) {
        try {
            const cacheKey = `ingredient_${ingredient}`;
            if (this.cache.has(cacheKey)) return this.cache.get(cacheKey);

            const response = await fetch(`${this.baseURL}/filter.php?i=${ingredient}`);
            if (!response.ok) throw new Error('Network response was not ok');

            const data = await response.json();
            this.cache.set(cacheKey, data.meals || []);
            return data.meals || [];
        } catch (error) {
            console.error('Error fetching recipes:', error);
            return [];
        }
    }

    async getRecipeDetails(id) {
        try {
            const cacheKey = `recipe_${id}`;
            if (this.cache.has(cacheKey)) return this.cache.get(cacheKey);

            const response = await fetch(`${this.baseURL}/lookup.php?i=${id}`);
            const data = await response.json();
            const recipe = data.meals?.[0];
            if (recipe) this.cache.set(cacheKey, recipe);
            return recipe;
        } catch (error) {
            console.error('Error fetching recipe details:', error);
            return null;
        }
    }

    async getRandomRecipes(count = 6) {
        try {
            const promises = Array.from({ length: count }, () =>
                fetch(`${this.baseURL}/random.php`).then(res => res.json())
            );
            const results = await Promise.all(promises);
            return results.map(result => result.meals[0]).filter(Boolean);
        } catch (error) {
            console.error('Error fetching random recipes:', error);
            return [];
        }
    }

    async searchByCategory(category) {
        try {
            const response = await fetch(`${this.baseURL}/filter.php?c=${category}`);
            const data = await response.json();
            return data.meals || [];
        } catch (error) {
            console.error('Error fetching category recipes:', error);
            return [];
        }
    }
}

// Export for use in React app
window.RecipeService = RecipeService;
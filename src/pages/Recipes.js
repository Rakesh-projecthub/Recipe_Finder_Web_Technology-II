function Recipes({ recipes = null, loading = false }) {
  const [internalRecipes, setInternalRecipes] = React.useState([]);
  const [internalLoading, setInternalLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [message, setMessage] = React.useState(null);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [selectedRecipe, setSelectedRecipe] = React.useState(null);
  const [searchFocused, setSearchFocused] = React.useState(false);

  // Inject global styles
  React.useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .recipes-container {
        min-height: 100vh;
        background: linear-gradient(120deg, #1a202c 0%, #2d3748 50%, #4a5568 100%);
        padding: 3rem 0;
        position: relative;
        overflow: hidden;
        animation: gradientShift 15s ease infinite;
        color: #fff;
      }
      @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .recipes-container::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 50%);
        animation: rotate 30s linear infinite;
        pointer-events: none;
      }
      @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .search-container {
        background: rgba(26, 32, 44, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 2rem;
        padding: 3rem;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 10px 20px rgba(0, 0, 0, 0.3);
        transition: all 0.4s cubic-bezier(.25,.8,.25,1);
        margin-bottom: 3rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
        position: relative;
        overflow: hidden;
      }
      .search-container::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(
          45deg,
          rgba(255,255,255,0) 0%,
          rgba(255,255,255,0.1) 50%,
          rgba(255,255,255,0) 100%
        );
        transform: rotate(45deg);
        animation: shimmer 6s linear infinite;
      }
      @keyframes shimmer {
        0% { transform: translateX(-100%) rotate(45deg); }
        100% { transform: translateX(100%) rotate(45deg); }
      }
      .search-container.focused {
        transform: translateY(-5px);
        box-shadow: 0 25px 45px rgba(50,50,93,.15),0 15px 25px rgba(0,0,0,.1);
      }
      .search-input {
        border: 2px solid #4a5568;
        border-radius: 1rem;
        padding: 1rem 1.5rem;
        font-size: 1.1rem;
        transition: all 0.3s ease;
        background: rgba(45, 55, 72, 0.9);
        color: #fff;
      }
      .search-input::placeholder {
        color: #a0aec0;
      }
      .search-input:focus {
        border-color: #60a5fa;
        box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2);
        background: rgba(45, 55, 72, 0.95);
      }
      .search-button {
        background: linear-gradient(45deg, #3182ce, #60a5fa);
        border: none;
        border-radius: 1rem;
        padding: 1rem 2rem;
        color: white;
        font-weight: 600;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      }
      .search-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 7px 14px rgba(50,50,93,.1),0 3px 6px rgba(0,0,0,.08);
      }
      .search-button:active {
        transform: translateY(1px);
      }
      .recipe-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 2.5rem;
        padding: 1.5rem;
        perspective: 1000px;
      }
      .recipe-card {
        background: rgba(26, 32, 44, 0.98);
        border-radius: 1.5rem;
        overflow: hidden;
        transition: all 0.5s cubic-bezier(.25,.8,.25,1);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3), 0 5px 15px rgba(0, 0, 0, 0.2);
        transform-style: preserve-3d;
        position: relative;
        backdrop-filter: blur(5px);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .recipe-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 100%;
        background: linear-gradient(
          45deg,
          transparent 0%,
          rgba(255,255,255,0.2) 50%,
          transparent 100%
        );
        transform: translateX(-100%);
        transition: transform 0.6s cubic-bezier(.25,.8,.25,1);
      }
      .recipe-card:hover::before {
        transform: translateX(100%);
      }
      .recipe-card:hover {
        transform: translateY(-15px) rotateX(5deg) rotateY(2deg);
        box-shadow: 
          0 30px 60px rgba(50,50,93,.15),
          0 15px 35px rgba(0,0,0,.1),
          0 5px 15px rgba(0,123,255,0.1);
      }
      .recipe-img-wrapper {
        position: relative;
        overflow: hidden;
        padding-top: 75%;
      }
      .recipe-img {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: all 0.6s cubic-bezier(.25,.8,.25,1);
        transform-origin: center;
      }
      .recipe-card:hover .recipe-img {
        transform: scale(1.1) translateZ(20px);
        filter: brightness(1.1) contrast(1.1);
      }
      .recipe-content {
        padding: 2rem;
        position: relative;
        background: linear-gradient(
          to bottom,
          rgba(26, 32, 44, 0.95),
          rgba(26, 32, 44, 0.98)
        );
        transform-style: preserve-3d;
        perspective: 1000px;
      }
      .recipe-title {
        font-size: 1.35rem;
        font-weight: 700;
        color: #fff;
        margin-bottom: 1rem;
        transition: all 0.4s cubic-bezier(.25,.8,.25,1);
        position: relative;
        text-shadow: 0 2px 4px rgba(0,0,0,0.2);
      }
      .recipe-category {
        color: #a0aec0;
        font-size: 0.95rem;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .recipe-title::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 0;
        height: 2px;
        background: linear-gradient(45deg, #4299e1, #667eea);
        transition: width 0.4s ease;
      }
      .recipe-card:hover .recipe-title {
        transform: translateZ(30px);
        color: #2b6cb0;
      }
      .recipe-card:hover .recipe-title::after {
        width: 50%;
      }
      .message-toast {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 2rem;
        border-radius: 1rem;
        background: rgba(26, 32, 44, 0.95);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3), 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease forwards;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #fff;
        backdrop-filter: blur(10px);
      }
      .message-toast.success {
        background: linear-gradient(45deg, rgba(40, 167, 69, 0.95), rgba(32, 201, 151, 0.95));
        border-color: rgba(40, 167, 69, 0.3);
      }
      .message-toast.info {
        background: linear-gradient(45deg, rgba(23, 162, 184, 0.95), rgba(13, 202, 240, 0.95));
        border-color: rgba(23, 162, 184, 0.3);
      }
      .message-toast.danger {
        background: linear-gradient(45deg, rgba(220, 53, 69, 0.95), rgba(255, 71, 87, 0.95));
        border-color: rgba(220, 53, 69, 0.3);
      }
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      .loading-spinner {
        width: 80px;
        height: 80px;
        border: 3px solid transparent;
        border-top: 3px solid #4299e1;
        border-right: 3px solid #48bb78;
        border-bottom: 3px solid #ed8936;
        border-left: 3px solid #9f7aea;
        border-radius: 50%;
        animation: spin 1.5s cubic-bezier(.25,.8,.25,1) infinite;
        margin: 2rem auto;
        filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
        position: relative;
      }
      .loading-spinner::before {
        content: '';
        position: absolute;
        top: -8px;
        left: -8px;
        right: -8px;
        bottom: -8px;
        border: 3px solid transparent;
        border-top: 3px solid rgba(66,153,225,0.3);
        border-right: 3px solid rgba(72,187,120,0.3);
        border-bottom: 3px solid rgba(237,137,54,0.3);
        border-left: 3px solid rgba(159,122,234,0.3);
        border-radius: 50%;
        animation: spin 2s cubic-bezier(.25,.8,.25,1) infinite reverse;
      }
      .loading-spinner::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 40%;
        height: 40%;
        background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%);
        transform: translate(-50%, -50%);
        animation: pulse 1s ease-in-out infinite;
      }
      @keyframes pulse {
        0% { opacity: 0.5; transform: translate(-50%, -50%) scale(0.8); }
        50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
        100% { opacity: 0.5; transform: translate(-50%, -50%) scale(0.8); }
      }
      .loading-container {
        text-align: center;
        padding: 3rem;
        background: rgba(255,255,255,0.9);
        border-radius: 2rem;
        backdrop-filter: blur(10px);
        box-shadow: 0 15px 35px rgba(50,50,93,.1), 0 5px 15px rgba(0,0,0,.07);
        max-width: 400px;
        margin: 2rem auto;
      }
      .loading-text {
        margin-top: 1.5rem;
        color: #6c757d;
        font-size: 1.1rem;
        font-weight: 500;
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Show message helper
  const showMessage = (msg, type = 'info') => {
    setMessage({ msg, type });
    setTimeout(() => setMessage(null), 2500);
  };

  // Add to Favourites
  const addToFavourites = (recipe) => {
    let favs = JSON.parse(localStorage.getItem('favourites') || '[]');
    if (!favs.some(r => r.idMeal === recipe.idMeal)) {
      favs.push(recipe);
      localStorage.setItem('favourites', JSON.stringify(favs));
      showMessage('Added to favourites!', 'success');
    } else {
      showMessage('Already in favourites!', 'info');
    }
  };

  // Search recipes by ingredient(s)
  const searchRecipes = async () => {
    if (!searchTerm.trim()) return;
    setInternalLoading(true);
    setHasSearched(true);
    try {
      const api = new window.RecipeService();
      const ingredients = searchTerm.split(',').map(s => s.trim()).filter(Boolean);
      let results = [];
      if (ingredients.length === 1) {
        results = await api.searchByIngredient(ingredients[0]);
      } else {
        const allResults = await Promise.all(ingredients.map(i => api.searchByIngredient(i)));
        results = allResults.reduce((acc, curr) => {
          if (acc.length === 0) return curr;
          return acc.filter(r => curr.some(c => c.idMeal === r.idMeal));
        }, []);
      }
      setInternalRecipes(results);
      showMessage(`Found ${results.length} recipes!`, 'success');
    } catch (error) {
      showMessage('Error searching recipes', 'danger');
    } finally {
      setInternalLoading(false);
    }
  };

  React.useEffect(() => {
    // Fetch more recipes on first load or if user clears search
    if (!hasSearched) {
      setInternalLoading(true);
      setError("");
      const service = new window.RecipeService();
      service.getRandomRecipes(15)
        .then(recipes => {
          setInternalRecipes(recipes);
          showMessage(`Discover ${recipes.length} amazing recipes!`, 'success');
        })
        .catch(() => {
          setError("Failed to load recipes.");
          showMessage('Error loading recipes', 'danger');
        })
        .finally(() => setInternalLoading(false));
    }
  }, [hasSearched]);

  const style = `
    <style>
      .recipe-section {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        border-radius: 2rem;
        padding: 2rem;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      }
      .recipe-modal .modal-content {
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .recipe-hero {
        overflow: hidden;
        border-radius: 0.5rem;
      }
      .recipe-overlay-details {
        position: absolute;
        bottom: 1rem;
        left: 1rem;
        right: 1rem;
        display: flex;
        gap: 0.5rem;
        z-index: 1;
      }
      .modal-backdrop.show {
        opacity: 0.75;
      }
      .recipe-modal .modal-dialog {
        margin-top: 2rem;
      }
      .recipe-modal .modal-content {
        border: none;
        box-shadow: 0 25px 50px rgba(0,0,0,0.5);
      }
      .search-container {
        background: white;
        padding: 1.5rem;
        border-radius: 1rem;
        box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        margin-bottom: 2rem;
        transform: translateY(-20px);
      }
      .recipe-card {
        position: relative;
        transition: all 0.3s cubic-bezier(.25,.8,.25,1);
        border: none;
        border-radius: 1.5rem;
        overflow: hidden;
        background: white;
        box-shadow: 0 13px 27px -5px rgba(50,50,93,0.25),0 8px 16px -8px rgba(0,0,0,0.3);
      }
      .recipe-card:hover {
        transform: translateY(-10px) scale(1.02) rotateY(2deg);
        box-shadow: 0 30px 60px -12px rgba(50,50,93,0.25),0 18px 36px -18px rgba(0,0,0,0.3);
      }
      .recipe-img {
        height: 200px;
        object-fit: cover;
        border-radius: 1rem 1rem 0 0;
        transform-origin: center;
        transition: transform 0.3s ease-in-out;
      }
      .recipe-card:hover .recipe-img {
        transform: scale(1.1);
      }
      .recipe-title {
        font-size: 1.25rem;
        font-weight: 600;
        color: #2d3748;
        margin: 1rem 0;
      }
      .fav-btn {
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
        background: linear-gradient(135deg, #ff6b6b 0%, #ee5253 100%);
        border: none;
        color: white;
        font-weight: 500;
        letter-spacing: 0.5px;
      }
      .fav-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 7px 14px rgba(238,82,83,0.2);
      }
      .fav-btn i {
        transition: transform 0.3s ease;
      }
      .fav-btn:hover i {
        transform: scale(1.2);
      }
      .favorite-animation {
        animation: favoriteEffect 0.7s cubic-bezier(.25,.8,.25,1);
      }
      @keyframes favoriteEffect {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
      }
      .search-input {
        border: 2px solid #e2e8f0;
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
        transition: all 0.3s ease;
        box-shadow: 0 2px 4px rgba(0,0,0,0.04);
      }
      .search-input:focus {
        border-color: #4299e1;
        box-shadow: 0 0 0 3px rgba(66,153,225,0.2);
      }
      .loading-spinner {
        width: 50px;
        height: 50px;
        border: 5px solid #f3f3f3;
        border-top: 5px solid #3498db;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  `;

  const renderRecipeModal = () => {
    if (!selectedRecipe) return null;
    
    // Get all ingredients and measurements
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = selectedRecipe[`strIngredient${i}`];
      const measure = selectedRecipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient, measure });
      }
    }

    return (
      <>
        <div className="modal-backdrop show"></div>
        <div className="modal show d-block recipe-modal" tabIndex="-1">
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content bg-dark text-light">
              <div className="modal-header border-secondary">
                <h5 className="modal-title">{selectedRecipe.strMeal}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedRecipe(null)}></button>
              </div>
              <div className="modal-body">
                <div className="recipe-hero mb-4 position-relative">
                  <img 
                    src={selectedRecipe.strMealThumb} 
                    alt={selectedRecipe.strMeal} 
                    className="w-100 rounded-3"
                    style={{ maxHeight: '400px', objectFit: 'cover' }}
                  />
                  <div className="recipe-overlay-details">
                    <span className="badge bg-primary me-2">
                      <i className="fas fa-utensils me-2"></i>{selectedRecipe.strCategory}
                    </span>
                    <span className="badge bg-secondary">
                      <i className="fas fa-globe me-2"></i>{selectedRecipe.strArea}
                    </span>
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6">
                    <h6 className="border-bottom border-secondary pb-2 mb-3">
                      <i className="fas fa-list me-2"></i>Ingredients
                    </h6>
                    <ul className="list-unstyled">
                      {ingredients.map((item, index) => (
                        <li key={index} className="mb-2">
                          <i className="fas fa-check text-success me-2"></i>
                          <span className="fw-bold">{item.measure}</span> {item.ingredient}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h6 className="border-bottom border-secondary pb-2 mb-3">
                      <i className="fas fa-info-circle me-2"></i>Instructions
                    </h6>
                    {selectedRecipe.strInstructions.split('.').filter(Boolean).map((step, index) => (
                      <p key={index} className="mb-2">
                        <span className="badge bg-primary me-2">{index + 1}</span>
                        {step.trim()}.
                      </p>
                    ))}
                  </div>
                </div>

                {selectedRecipe.strYoutube && (
                  <div className="mt-4">
                    <h6 className="border-bottom border-secondary pb-2 mb-3">
                      <i className="fab fa-youtube me-2 text-danger"></i>Video Tutorial
                    </h6>
                    <div className="ratio ratio-16x9">
                      <iframe
                        src={`https://www.youtube.com/embed/${selectedRecipe.strYoutube.split('v=')[1]}`}
                        title="Recipe Video"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-footer border-secondary">
                <button className="btn btn-secondary" onClick={() => setSelectedRecipe(null)}>Close</button>
                <button 
                  className="btn btn-primary"
                  onClick={() => addToFavourites(selectedRecipe)}
                >
                  <i className="fas fa-heart me-2"></i>Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      {renderRecipeModal()}
      <div dangerouslySetInnerHTML={{ __html: style }} />
      <div className="recipe-section">
        <h2 className="display-4 fw-bold mb-4 text-center">
          {!hasSearched ? "Discover Delicious Recipes" : "Search Results"}
        </h2>
        <div className="search-container">
          <form className="d-flex gap-3" onSubmit={e => { e.preventDefault(); searchRecipes(); }}>
            <input 
              type="text" 
              className="form-control search-input" 
              placeholder="🔍 Search recipes by ingredients (e.g., chicken, tomato)" 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
            />
            <button 
              className="btn btn-primary btn-glow px-4 rounded-pill" 
              type="submit" 
              disabled={internalLoading}
            >
              {internalLoading ? (
                <span className="spinner-border spinner-border-sm me-2"></span>
              ) : (
                <i className="fas fa-utensils me-2"></i>
              )}
              Find Recipes
            </button>
          </form>
        </div>

        {message && (
          <div className={`alert alert-${message.type} text-center rounded-pill mb-4`} role="alert">
            {message.msg}
          </div>
        )}

        {(internalLoading || loading) ? (
          <div className="text-center py-5">
            <div className="loading-spinner mx-auto mb-3"></div>
            <p className="text-muted">Cooking up some results...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger rounded-3 mb-4">{error}</div>
        ) : (
          <div className="row g-4">
            {(internalRecipes || []).map(recipe => (
              <div className="col-md-6 col-lg-4 mb-4 fade-in" key={recipe.idMeal}>
                <div className="card recipe-card card-3d h-100">
                  <img 
                    src={recipe.strMealThumb} 
                    alt={recipe.strMeal}
                    className="card-img-top" 
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{recipe.strMeal}</h5>
                    <p className="card-text text-muted">
                      <small>
                        <i className="fas fa-utensils me-2"></i>
                        {recipe.strCategory || 'Mixed'}
                      </small>
                    </p>
                    <p className="card-text text-muted">
                      <small>
                        <i className="fas fa-globe me-2"></i>
                        {recipe.strArea || 'International'}
                      </small>
                    </p>
                    <div className="mt-auto">
                      <div className="d-flex gap-2">
                        <button 
                          className="btn btn-gradient flex-fill"
                          onClick={() => setSelectedRecipe(recipe)}
                        >
                          <i className="fas fa-eye me-2"></i>
                          View Recipe
                        </button>
                        <button 
                          className="btn btn-outline-danger"
                          onClick={() => addToFavourites(recipe)}
                        >
                          <i className="fas fa-heart"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

window.Recipes = Recipes;
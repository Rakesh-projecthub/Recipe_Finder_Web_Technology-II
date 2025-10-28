function Home({ searchTerm = '', setSearchTerm = () => {}, onSearch = () => {}, loading = false }) {
  const [popularRecipes, setPopularRecipes] = React.useState([]);
  const [loadingRecipes, setLoadingRecipes] = React.useState(true);

  React.useEffect(() => {
    const fetchPopularRecipes = async () => {
      try {
        const service = new window.RecipeService();
        const recipes = await service.getRandomRecipes(12);
        setPopularRecipes(recipes);
      } catch (error) {
        console.error('Error fetching popular recipes:', error);
      } finally {
        setLoadingRecipes(false);
      }
    };
    
    fetchPopularRecipes();
  }, []);
  React.useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .home-container {
        min-height: calc(100vh - 100px);
        background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
        position: relative;
        overflow: hidden;
        padding: 4rem 0;
        color: #fff;
      }
      .hero-section {
        background: rgba(26, 32, 44, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 2.5rem;
        padding: 3rem;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 10px 20px rgba(0, 0, 0, 0.3);
        position: relative;
        z-index: 1;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .hero-title {
        font-size: 3.5rem;
        font-weight: 800;
        background: linear-gradient(45deg, #60a5fa, #93c5fd);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 1.5rem;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }
      .popular-section {
        margin-top: 4rem;
        padding: 3rem 2rem;
        background: rgba(26, 32, 44, 0.95);
        border-radius: 2rem;
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.4);
        position: relative;
        overflow: hidden;
      }
      .popular-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(
          90deg,
          transparent 0%,
          rgba(96, 165, 250, 0.3) 50%,
          transparent 100%
        );
      }
      .popular-title {
        font-size: 2.5rem;
        font-weight: 800;
        text-align: center;
        margin-bottom: 3rem;
        background: linear-gradient(45deg, #60a5fa, #93c5fd);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        position: relative;
        display: inline-block;
        left: 50%;
        transform: translateX(-50%);
        padding: 0 2rem;
      }
      .popular-title::before,
      .popular-title::after {
        content: '';
        position: absolute;
        top: 50%;
        width: 50px;
        height: 2px;
        background: linear-gradient(90deg, #60a5fa, transparent);
      }
      .popular-title::before {
        right: 100%;
      }
      .popular-title::after {
        left: 100%;
        transform: rotate(180deg);
      }
      .recipe-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 2.5rem;
        padding: 1.5rem;
        perspective: 2000px;
      }
      .recipe-card {
        position: relative;
        background: rgba(26, 32, 44, 0.95);
        border-radius: 1.5rem;
        overflow: hidden;
        transition: all 0.5s cubic-bezier(.25,.8,.25,1);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        transform-style: preserve-3d;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .recipe-card:hover {
        transform: translateY(-15px) rotateX(5deg);
        box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
      }
      .recipe-img-wrapper {
        position: relative;
        padding-top: 75%;
        overflow: hidden;
      }
      .recipe-img {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s cubic-bezier(.25,.8,.25,1);
      }
      .recipe-card:hover .recipe-img {
        transform: scale(1.1) translateZ(20px);
      }
      .recipe-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: 2rem 1.5rem 1.5rem;
        background: linear-gradient(to top, 
          rgba(0, 0, 0, 0.9) 0%,
          rgba(0, 0, 0, 0.7) 50%,
          transparent 100%);
        transform: translateY(30%);
        transition: transform 0.5s cubic-bezier(.25,.8,.25,1);
      }
      .recipe-card:hover .recipe-overlay {
        transform: translateY(0);
      }
      .recipe-name {
        color: #fff;
        font-size: 1.25rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }
      .recipe-category {
        color: #a0aec0;
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin: 0;
      }
      .favorite-btn {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: rgba(26, 32, 44, 0.9);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 10;
        backdrop-filter: blur(4px);
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      }
      .favorite-btn i {
        color: #e53e3e;
        font-size: 1.2rem;
        transition: all 0.3s ease;
      }
      .favorite-btn:hover {
        transform: scale(1.15);
        box-shadow: 0 6px 8px rgba(0, 0, 0, 0.3);
      }
      .favorite-btn:hover i {
        transform: scale(1.2);
        color: #f56565;
      }
      .loading-container {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
      }
      .loading-spinner {
        width: 60px;
        height: 60px;
        border: 3px solid transparent;
        border-top: 3px solid #60a5fa;
        border-right: 3px solid #48bb78;
        border-bottom: 3px solid #ed8936;
        border-left: 3px solid #9f7aea;
        border-radius: 50%;
        animation: spin 1.5s cubic-bezier(.25,.8,.25,1) infinite;
        margin: 0 auto 1.5rem;
      }
      .loading-text {
        color: #a0aec0;
        font-size: 1.1rem;
        font-weight: 500;
      }
      .no-recipes {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
        color: #a0aec0;
      }
      .no-recipes i {
        font-size: 3rem;
        margin-bottom: 1rem;
        opacity: 0.7;
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      .hero-subtitle {
        font-size: 1.25rem;
        color: #a0aec0;
        line-height: 1.8;
        margin-bottom: 2.5rem;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
        position: relative;
        padding-left: 1rem;
      }
      .hero-subtitle::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.5rem;
        bottom: 0.5rem;
        width: 3px;
        background: linear-gradient(to bottom, #60a5fa, #93c5fd);
        border-radius: 3px;
      }
      .search-input {
        border: 2px solid #4a5568;
        padding: 1rem 1.5rem;
        font-size: 1.1rem;
        transition: all 0.3s ease;
        background: rgba(45, 55, 72, 0.9);
        border-radius: 1.5rem;
        width: 100%;
        max-width: 400px;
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
        padding: 1rem 2rem;
        font-weight: 600;
        letter-spacing: 0.5px;
        transition: all 0.3s ease;
        border-radius: 1.5rem;
        color: white;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      }
      .search-button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 6px 8px rgba(0, 0, 0, 0.3);
        background: linear-gradient(45deg, #2c5282, #4299e1);
      }
      .search-button {
        background: linear-gradient(45deg, #4299e1, #667eea);
        border: none;
        padding: 1rem 2rem;
        font-weight: 600;
        letter-spacing: 0.5px;
        transition: all 0.3s ease;
        border-radius: 1.5rem;
        color: white;
      }
      .search-button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 7px 14px rgba(50,50,93,.1), 0 3px 6px rgba(0,0,0,.08);
      }
      .search-button:active:not(:disabled) {
        transform: translateY(1px);
      }
      .hero-image {
        position: relative;
        transform-style: preserve-3d;
        perspective: 1000px;
      }
      .hero-image img {
        border-radius: 2rem;
        box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        transform: rotateY(12deg) rotateX(4deg);
        transition: all 0.5s cubic-bezier(.25,.8,.25,1);
      }
      .hero-image:hover img {
        transform: rotateY(0deg) rotateX(0deg) scale(1.05);
      }
      .popular-section {
        margin-top: 4rem;
        padding-top: 3rem;
        border-top: 2px solid rgba(0,0,0,0.05);
      }
      .popular-title {
        font-size: 2rem;
        font-weight: 700;
        color: #2d3748;
        margin-bottom: 2rem;
        text-align: center;
      }
      .recipe-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 2rem;
      }
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0px); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="home-container">
      <div className="container">
        <div className="hero-section">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="hero-title">Discover & Cook Amazing Recipes</h1>
              <p className="hero-subtitle">
                Search through thousands of delicious recipes, save your favorites, and become a master chef in your kitchen.
              </p>
              <form className="d-flex flex-wrap gap-3 mb-4" onSubmit={e => { e.preventDefault(); onSearch(); }}>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Enter ingredients (e.g., chicken, tomatoes)"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                <button className="search-button" type="submit" disabled={loading}>
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-2"></span>
                  ) : (
                    <i className="fas fa-search me-2"></i>
                  )}
                  Find Recipes
                </button>
              </form>
            </div>
            <div className="col-lg-5">
              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
                  alt="Delicious Food"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="popular-section">
          <h2 className="popular-title">
            <i className="fas fa-star text-warning me-2"></i>
            Popular Recipes
            <i className="fas fa-star text-warning ms-2"></i>
          </h2>
          <div className="recipe-grid">
            {loadingRecipes ? (
              <div className="loading-container">
                <div className="loading-spinner"></div>
                <p className="loading-text">Discovering culinary delights...</p>
              </div>
            ) : popularRecipes.length > 0 ? (
              popularRecipes.map(recipe => (
                <div key={recipe.idMeal} className="recipe-card">
                  <div className="recipe-img-wrapper">
                    <img 
                      src={recipe.strMealThumb} 
                      alt={recipe.strMeal} 
                      className="recipe-img"
                    />
                    <div className="recipe-overlay">
                      <h3 className="recipe-name">{recipe.strMeal}</h3>
                      <p className="recipe-category">{recipe.strCategory}</p>
                    </div>
                  </div>
                  <button 
                    className="favorite-btn"
                    onClick={() => {
                      let favs = JSON.parse(localStorage.getItem('favourites') || '[]');
                      if (!favs.some(f => f.idMeal === recipe.idMeal)) {
                        favs.push(recipe);
                        localStorage.setItem('favourites', JSON.stringify(favs));
                      }
                    }}
                  >
                    <i className="fas fa-heart"></i>
                  </button>
                </div>
              ))
            ) : (
              <div className="no-recipes">
                <i className="fas fa-utensils"></i>
                <p>No recipes found. Please try again.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

window.Home = Home;
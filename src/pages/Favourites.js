function Favourites() {
  const [favs, setFavs] = React.useState([]);
  const [animation, setAnimation] = React.useState('');

  React.useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .favourites-container {
        min-height: calc(100vh - 100px);
        background: linear-gradient(135deg, #f6f9fc 0%, #e9ecef 100%);
        padding: 3rem 0;
        position: relative;
        overflow: hidden;
      }
      .favourites-header {
        text-align: center;
        margin-bottom: 3rem;
      }
      .favourites-title {
        font-size: 2.5rem;
        font-weight: 800;
        background: linear-gradient(45deg, #e53e3e, #ed64a6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 1rem;
      }
      .empty-favourites {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 2rem;
        padding: 3rem;
        text-align: center;
        box-shadow: 0 15px 35px rgba(50,50,93,.1), 0 5px 15px rgba(0,0,0,.07);
        max-width: 500px;
        margin: 0 auto;
      }
      .empty-icon {
        font-size: 4rem;
        background: linear-gradient(45deg, #ed64a6, #e53e3e);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 1rem;
      }
      .favourites-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 2rem;
        padding: 1rem;
      }
      .recipe-card {
        position: relative;
        transition: all 0.4s cubic-bezier(.25,.8,.25,1);
      }
      .recipe-card.fade-out {
        animation: fadeOut 0.5s ease forwards;
      }
      @keyframes fadeOut {
        from {
          opacity: 1;
          transform: scale(1);
        }
        to {
          opacity: 0;
          transform: scale(0.8);
        }
      }
      .remove-button {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: rgba(255, 255, 255, 0.9);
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
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      }
      .remove-button:hover {
        transform: scale(1.1);
        background: #fff;
        box-shadow: 0 6px 8px rgba(0,0,0,0.2);
      }
      .remove-button i {
        color: #e53e3e;
        font-size: 1.2rem;
        transition: transform 0.3s ease;
      }
      .remove-button:hover i {
        transform: rotate(90deg);
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  React.useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favourites") || "[]");
    setFavs(stored);
  }, []);

  const removeFav = (recipe) => {
    setAnimation(recipe.idMeal);
    setTimeout(() => {
      const updated = favs.filter(f => f.idMeal !== recipe.idMeal);
      setFavs(updated);
      localStorage.setItem("favourites", JSON.stringify(updated));
      setAnimation('');
    }, 500);
  };

  return (
    <div className="favourites-container">
      <div className="container">
        <div className="favourites-header">
          <h2 className="favourites-title">Your Favourite Recipes</h2>
          <p className="text-muted">All your saved recipes in one place</p>
        </div>

        {favs.length === 0 ? (
          <div className="empty-favourites">
            <i className="fas fa-heart empty-icon"></i>
            <h3 className="mb-3">No Favourites Yet</h3>
            <p className="text-muted mb-0">
              Start exploring recipes and save your favourites to see them here!
            </p>
          </div>
        ) : (
          <div className="favourites-grid">
            {favs.map(recipe => (
              <div key={recipe.idMeal} className={`recipe-card ${animation === recipe.idMeal ? 'fade-out' : ''}`}>
                <button 
                  className="remove-button"
                  onClick={() => removeFav(recipe)}
                  title="Remove from favourites"
                >
                  <i className="fas fa-times"></i>
                </button>
                <window.RecipeCard 
                  recipe={recipe} 
                  showFav={false} 
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

window.Favourites = Favourites;
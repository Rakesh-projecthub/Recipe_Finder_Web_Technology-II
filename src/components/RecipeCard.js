function RecipeCard({ recipe, onClick, showFav, onFav }) {
  const [isHovered, setIsHovered] = React.useState(false);

  const style = `
    <style>
      .recipe-card-enhanced {
        position: relative;
        transition: all 0.4s cubic-bezier(.25,.8,.25,1);
        border: none;
        border-radius: 1.5rem;
        overflow: hidden;
        background: white;
        box-shadow: 0 13px 27px -5px rgba(50,50,93,0.25),0 8px 16px -8px rgba(0,0,0,0.3);
        cursor: pointer;
      }
      .recipe-card-enhanced:hover {
        transform: translateY(-10px) scale(1.02) rotateY(2deg);
        box-shadow: 0 30px 60px -12px rgba(50,50,93,0.25),0 18px 36px -18px rgba(0,0,0,0.3);
      }
      .recipe-img-enhanced {
        height: 220px;
        object-fit: cover;
        transform-origin: center;
        transition: transform 0.4s ease-in-out;
      }
      .recipe-card-enhanced:hover .recipe-img-enhanced {
        transform: scale(1.1);
      }
      .recipe-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
        padding: 2rem 1rem 1rem;
        transform: translateY(${isHovered ? '0' : '20px'});
        opacity: ${isHovered ? '1' : '0'};
        transition: all 0.3s ease;
      }
      .recipe-title-enhanced {
        color: white;
        font-size: 1.25rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        text-shadow: 0 2px 4px rgba(0,0,0,0.2);
      }
      .recipe-category {
        color: rgba(255,255,255,0.9);
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .recipe-fav-btn {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: white;
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: scale(${isHovered ? '1' : '0.8'});
        opacity: ${isHovered ? '1' : '0.8'};
        transition: all 0.3s ease;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      }
      .recipe-fav-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 8px rgba(0,0,0,0.2);
      }
      .recipe-fav-btn i {
        color: #e74c3c;
        font-size: 1.2rem;
        transition: transform 0.3s ease;
      }
      .recipe-fav-btn:hover i {
        transform: scale(1.2);
      }
    </style>
  `;

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: style }} />
      <div 
        className="recipe-card-enhanced"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <img 
          src={recipe.strMealThumb} 
          className="recipe-img-enhanced w-100" 
          alt={recipe.strMeal} 
        />
        <div className="recipe-overlay">
          <h5 className="recipe-title-enhanced">{recipe.strMeal}</h5>
          <p className="recipe-category mb-0">{recipe.strCategory || 'Mixed'}</p>
        </div>
        {showFav && (
          <button 
            className="recipe-fav-btn" 
            onClick={e => {
              e.stopPropagation();
              onFav && onFav(recipe);
            }}
            title="Add to Favourites"
          >
            <i className="fas fa-heart"></i>
          </button>
        )}
      </div>
    </>
  );
}

window.RecipeCard = RecipeCard;
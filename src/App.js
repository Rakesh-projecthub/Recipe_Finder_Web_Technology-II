// Entry point for the React app

// Import Navbar and Home components
// (Assumes Babel is set up for JSX and ES6 imports)
// If not, use window.Navbar and window.Home after loading via script tags


function App() {
  const [page, setPage] = React.useState('home');
  const [searchTerm, setSearchTerm] = React.useState("");
  const [recipes, setRecipes] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState(null);

  // Show message helper
  const showMessage = (msg, type = 'info') => {
    setMessage({ msg, type });
    setTimeout(() => setMessage(null), 2500);
  };

  // Search recipes by ingredient(s)
  const searchRecipes = async () => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    try {
      const api = new window.RecipeService();
      // Split by comma, trim, and filter out empty
      const ingredients = searchTerm.split(',').map(s => s.trim()).filter(Boolean);
      let results = [];
      if (ingredients.length === 1) {
        results = await api.searchByIngredient(ingredients[0]);
      } else {
        // For multiple ingredients, get intersection of all results
        const allResults = await Promise.all(ingredients.map(i => api.searchByIngredient(i)));
        // Intersect by idMeal
        results = allResults.reduce((acc, curr) => {
          if (acc.length === 0) return curr;
          return acc.filter(r => curr.some(c => c.idMeal === r.idMeal));
        }, []);
      }
      setRecipes(results);
      setPage('recipes');
      showMessage(`Found ${results.length} recipes!`, 'success');
    } catch (error) {
      showMessage('Error searching recipes', 'danger');
    } finally {
      setLoading(false);
    }
  };

  // Navigation handler
  const handleNav = (target) => {
    setPage(target);
    window.scrollTo(0, 0);
  };

  // Patch Navbar to use navigation
  React.useEffect(() => {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
      link.onclick = (e) => {
        e.preventDefault();
        const text = link.textContent.trim().toLowerCase();
        handleNav(text);
      };
    });
    // Login/Register buttons
    const loginBtn = document.querySelector('button[data-bs-target="#loginModal"]');
    if (loginBtn) loginBtn.onclick = () => {};
    const registerBtn = document.querySelector('button.btn-primary.btn-glow');
    if (registerBtn) registerBtn.setAttribute('data-bs-toggle', 'modal');
    if (registerBtn) registerBtn.setAttribute('data-bs-target', '#registerModal');
  }, [page]);

  // Render correct page/component
  let PageComponent = null;
  if (page === 'home') {
    // Render Home with search bar props
    PageComponent = () => window.Home({
      searchTerm,
      setSearchTerm,
      onSearch: searchRecipes,
      loading,
    });
  } else if (page === 'recipes') {
    // Render Recipes with search results
    PageComponent = () => window.Recipes({
      recipes,
      loading,
    });
  } else if (page === 'favourites') PageComponent = window.Favourites;
  else if (page === 'support') PageComponent = window.Support;

  const Navbar = window.Navbar;
  const LoginModal = window.LoginModal;
  const RegisterModal = window.RegisterModal;

  return (
    <>
      {Navbar && <Navbar />}
      <div className="container py-5">
        {message && (
          <div className={`alert alert-${message.type} text-center`} role="alert">{message.msg}</div>
        )}
        {PageComponent && <PageComponent />}
      </div>
      {LoginModal && <LoginModal />}
      {RegisterModal && <RegisterModal />}
    </>
  );
}



// Make Home, Recipes, Favourites, Support, LoginModal, RegisterModal available globally for CDN/Babel usage
// (Navbar is attached to window in src/components/Navbar.js)
window.Home = window.Home;
window.Recipes = window.Recipes;
window.Favourites = window.Favourites;
window.Support = window.Support;
window.LoginModal = window.LoginModal;
window.RegisterModal = window.RegisterModal;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);


function Home({ setIsAuthenticated }) {

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div>
      <h2>Welcome to Code Playground!</h2>

      <p>You are successfully logged in.</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Home;

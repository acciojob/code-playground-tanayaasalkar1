
function Login({ setIsAuthenticated }) {

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <div>
      <h2>Login Page</h2>
      <p>Please login to access Code Playground.</p>

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;


import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import PrivateRoute from "./PrivateRoute";
import Login from "./Login";
import Home from "./Home";

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>

      <div className="main-container">

        <h1>Code Playground</h1>

        {/* Navigation Links */}

        <nav>
          <Link to="/login">Login</Link>
          {" | "}
          <Link to="/home">Home</Link>
        </nav>

        <p>
          Authentication Status: 
          {isAuthenticated ? " Logged In" : " Not Logged In"}
        </p>

        <Routes>

          {/* Public Route */}

          <Route
            path="/login"
            element={
              <Login setIsAuthenticated={setIsAuthenticated} />
            }
          />

          {/* Private Route */}

          <Route
            path="/home"
            element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Home setIsAuthenticated={setIsAuthenticated} />
              </PrivateRoute>
            }
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;

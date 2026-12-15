import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  // Login
  async function login(email, password) {

    const response = await axios.get(
      `http://localhost:3000/users?email=${email}`
    );

    const users = response.data;

    if (users.length === 0) {
      return false;
    }

    const foundUser = users[0];

    if (foundUser.password !== password) {
      return false;
    }

    setUser(foundUser);

    localStorage.setItem("userId", foundUser.id);

    return true;
  }

  // Register
  async function register(username, email, password) {

    const response = await axios.get(
      `http://localhost:3000/users?username=${username}`
    );

    if (response.data.length > 0) {
      return false;
    }

    await axios.post("http://localhost:3000/users", {
      username,
      email,
      password
    });

    return true;
  }

  // Logout
  function logout() {
    setUser(null);
    localStorage.removeItem("userId");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
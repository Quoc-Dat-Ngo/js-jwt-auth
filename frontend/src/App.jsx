import { createContext, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Login from "./components/Login";
import Register from "./components/Register";
import MainLayout from "./layout/MainLayout";
import Protected from "./components/Protected";
import Content from "./components/Content";
import ProtectedRoute from "./layout/ProtectedRoute";

export const UserContext = createContext([]);

function App() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function refreshTokenChecker() {
      const result = await (
        await fetch("http://localhost:4000/refresh_token", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        })
      ).json();

      console.log(result);
      setUser({ accessToken: result.accessToken });
      setLoading(false);
    }
    refreshTokenChecker();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <BrowserRouter>
      <UserContext.Provider value={[user, setUser]}>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<MainLayout />}>
              <Route path="/register" element={<Register />} />
              <Route path="/protected" element={<Protected />} />
              <Route
                path="/"
                element={
                  // <ProtectedRoute>
                  <Content />
                  // </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </div>
      </UserContext.Provider>
    </BrowserRouter>
  );
}

export default App;

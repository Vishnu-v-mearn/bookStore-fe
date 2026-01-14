import { createContext, useState } from "react";

export const authContext = createContext();

//Children defines app
// We will wrap the app with this provider, so the children represents the app component

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const saveToken = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const removeToken = () => {
    localStorage.clear();
    setToken(null);
  };

  return (
    //This means we will wrap authProvider with App.jsx and app can access the authContext which provides the values
    <authContext.Provider value={{ token, saveToken, removeToken }}>
      {children}
    </authContext.Provider>
  );
};

import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import { getUser } from "../services/projects";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const { accessToken, isAuthenticated } = useAuth();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      getUser(accessToken).then(setUser);
    }
  }, [isAuthenticated]);

  return (
    <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);

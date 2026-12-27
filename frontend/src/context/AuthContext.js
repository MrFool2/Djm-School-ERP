import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { fetchMe } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        try {
          if (user) {
            const data = await fetchMe();
            setProfile(data);
          } else {
            setProfile(null);
          }
        } catch (error) {
          console.error(error.message);
          setProfile(null);
        } finally {
          setLoading(false); // runs on success AND failure
        }
        console.log("1. auth checked, user:", !!user);      // first line in the callback
      });
      console.log("2. profile received");                 // after await fetchMe()
   
      
      return unsubscribe;
    }, []);
    console.log("3. finished");
      

  return (
    <AuthContext.Provider value={{ profile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
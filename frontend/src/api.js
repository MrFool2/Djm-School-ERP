
import {auth} from "./firebase";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://127.0.0.1:8000";

export async function fetchMe(){
    const user = auth.currentUser;
    if (!user) {
        throw new Error("You are not signed in.");
    }
    const token = await user.getIdToken();

   const response = await fetch(`${API_BASE_URL}/api/me/`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

   
   if(!response.ok){
       const detail = await response.text();
       throw new Error(`Could not load your school profile (${response.status})${detail ? `: ${detail}` : ""}`);
    }
    const data= await response.json();
 
    
   
    if(!data){
        throw new Error("User data not found!");
    }
    return data;
}
export async function fetchAdminCheck() {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("You are not signed in.");
  }
  const token = await user.getIdToken();

  const response = await fetch(`${API_BASE_URL}/api/admin-check/`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error(`Admin check failed: ${response.status}`);
  }

  return response.json();
}

import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { createUserWithEmailAndPassword } from "firebase/auth/cordova";
import app from "../Firebase/Firebase.init";

const auth = getAuth(app);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [Loading, setLoading] = useState(true);

  // user signUp
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // User signIN
   
  const logIn=(email,password)=>{
    setLoading(true)
    return signInWithEmailAndPassword(auth,email,password)
  }

  // user signUp
  const logOut= ()=>{
  return signOut(auth)
  }

  // Observer  
useEffect(()=>{
   const unsubscribe= onAuthStateChanged(auth, (currentUser)=>{
        setUser(currentUser)
        setLoading(false)
    });
    return ()=>{
unsubscribe()
    }
},[])


  const authData = {
    user,
    setUser,
    createUser,
    logOut,
    logIn
  };
  return <AuthContext value={authData}> {children} </AuthContext>;
};

export default AuthProvider;

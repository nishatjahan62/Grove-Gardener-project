import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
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


// User update
const updateUser =(updatedData)=>{
    return updateProfile(auth.currentUser,updatedData)
} 

// signIN with google 
const googleProvider= new GoogleAuthProvider()
const SignInWithGoogle=()=>{
  return signInWithPopup(auth,googleProvider)
}



  const authData = {
    user,
    setUser,
    createUser,
    logOut,
    logIn,
    Loading,
    setLoading,
    updateUser,
    SignInWithGoogle
  };
  return <AuthContext.Provider value={authData}> {children} </AuthContext.Provider>;
};

export default AuthProvider;

import { useState } from "react";
import AuthContext from "./AuthContext";
import { getAuth } from "firebase/auth";
import { createUserWithEmailAndPassword } from "firebase/auth/cordova";
import app from "../Firebase/Firebase.init";




  const auth=getAuth(app)
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [Loading,SetLoading]=useState(true)

// user signUp
const createUser =(email,password)=>{
    SetLoading(true)
    return createUserWithEmailAndPassword(auth,email,password)
}





  const authData = {
    user,
    setUser,
    createUser,
  };
  return <AuthContext value={authData}> {children} </AuthContext>;
};

export default AuthProvider;

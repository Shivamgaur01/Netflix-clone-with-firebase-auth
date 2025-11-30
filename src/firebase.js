
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { EmailAuthProvider } from "firebase/auth/web-extension";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyA2EKpNT_VHmzjE4mJubXpG-pRTert7MVY",
  authDomain: "netflix-clone-32c13.firebaseapp.com",
  projectId: "netflix-clone-32c13",
  storageBucket: "netflix-clone-32c13.firebasestorage.app",
  messagingSenderId: "34282334131",
  appId: "1:34282334131:web:08a063cd33fda2318b8dc6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore()

const signup = async (name, email, password)=>{

    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid, 
            name,
            EmailAuthProvider: 'local',
            email, 
        })
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

const login = async (email, password)=>{
    try {
        await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }

}

const logout = ()=>{
    signOut(auth)
}

export {auth, db, login, signup, logout};
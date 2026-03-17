import { 
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut
} from "firebase/auth"

import { auth, db } from "../firebase/firebaseConfig"
import { doc, setDoc, getDoc } from "firebase/firestore"

export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password)
}

export const signupUser = async (email, password, username) => {

  const userCredential = await createUserWithEmailAndPassword(auth, email, password)
  const user = userCredential.user

  await setDoc(doc(db, "users", user.uid), {
    username,
    email,
    createdAt: new Date()
  })

  return user
}

export const logOutUser=async ()=>{
  await signOut(auth)
}

export const observeAuthState = (callback) => {

  return onAuthStateChanged(auth, async (user) => {

    if (!user) {
      callback(null)
      return
    }

    const docRef = doc(db, "users", user.uid)
    const snapshot = await getDoc(docRef)

    const userData = snapshot.data()

    callback({
      uid: user.uid,
      email: user.email,
      username: userData.username
    })

  })

}
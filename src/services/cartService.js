import { doc, setDoc, getDoc } from "firebase/firestore"
import { db } from "../firebase/firebaseConfig"

export const saveCart = async (userId, cartItems) => {

  const cartRef = doc(db, "carts", userId)

  await setDoc(
    cartRef,
    {
      cartItems: cartItems
    },
    { merge: true }
  )
}

export const getCart = async (userId) => {

  const cartRef = doc(db, "carts", userId)

  const snapshot = await getDoc(cartRef)

  if (snapshot.exists()) {
    return snapshot.data().cartItems
  }

  return []
}
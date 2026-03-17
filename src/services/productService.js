import { doc, addDoc, collection, getDoc, getDocs, query, where, deleteDoc, updateDoc, runTransaction } from "firebase/firestore"
import { db } from "../firebase/firebaseConfig"
import { ProductStatus } from "../entities/ProductStatus"

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET


const uploadImage = async (imageFile) => {

  const formData = new FormData()
  formData.append("file", imageFile)
  formData.append("upload_preset", uploadPreset)

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData
    }
  )

  const data = await res.json()

  return data.secure_url
}


export const addProduct = async (product, imageFile) => {

  let imageUrl = ""

  if (imageFile) {
    imageUrl = await uploadImage(imageFile)
  }

  await addDoc(collection(db, "products"), {
    ...product,
    image: imageUrl
  })
}


export const getProducts = async () => {

  const snapshot = await getDocs(collection(db, "products"))

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}


export const getProductById = async (id) => {

  const docRef = doc(db, "products", id)
  const snapshot = await getDoc(docRef)

  return {
    id: snapshot.id,
    ...snapshot.data()
  }
}

export const getUserProducts = async (userId) => {

  const q = query(
    collection(db, "products"),
    where("userId", "==", userId)
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}


export const deleteProduct = async (productId) => {

  await deleteDoc(doc(db, "products", productId))

}

export const updateProduct = async (productId, updatedData) => {

  const productRef = doc(db, "products", productId)

  await updateDoc(productRef, updatedData)

}

export const updateProductQuantity = async (productId, purchasedQty) => {

  const productRef = doc(db, "products", productId)

  await runTransaction(db, async (transaction) => {

    const snapshot = await transaction.get(productRef)

    if (!snapshot.exists()) {
      throw new Error("Product not found")
    }

    const product = snapshot.data()

    const remainingQty = product.quantity - purchasedQty

    if (remainingQty < 0) {
      throw new Error("Not enough stock")
    }

    transaction.update(productRef, {
      quantity: remainingQty,
      status:
        remainingQty <= 0
          ? ProductStatus.PURCHASED
          : ProductStatus.AVAILABLE
    })
  })
}

export const markProductPurchased = async (productId) => {

  const productRef = doc(db, "products", productId)

  await updateDoc(productRef, {
    status: ProductStatus.PURCHASED
  })

}
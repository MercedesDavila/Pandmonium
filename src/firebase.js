import firebase from "firebase/app";
import "firebase/auth";
import "firebase/firestore";
const settings = {experimentalForceLongPolling: true};
const config = {
  apiKey: "AIzaSyA1BTbsvBD4Xlhva8P3PSN0FvsFM8s44I8",
  authDomain: "pandmonium-c1fc7.firebaseapp.com",
  projectId: "pandmonium-c1fc7",
  storageBucket: "pandmonium-c1fc7.firebasestorage.app",
  messagingSenderId: "655019172186",
  appId: "1:655019172186:web:35ebad78920565f27c5363"
};

firebase.initializeApp(config);
firebase.firestore().settings(settings);

export const signInAnonymously = async () => {
  try {
    const result = await firebase.auth().signInAnonymously();
    return result.user;
  } catch (error) {
    console.error("Error en autenticación anónima:", error);
    throw error;
  }
};

export const validateAccessCode = async (code) => {
  try {
    const doc = await firebase
      .firestore()
      .collection("settings")
      .doc("access")
      .get();

    if (!doc.exists) {
      console.error("No existe settings/access");
      return false;
    }

    const data = doc.data();

    console.log("Código recibido:", JSON.stringify(code.trim()));
    console.log("Código en Firestore:", JSON.stringify(data.code));
    console.log("Estado enabled:", data.enabled);

    return data.enabled === true &&
      data.code === code.trim();
  } catch (error) {
    console.error("Error validando código:", error);
    throw error;
  }
};

export default firebase;
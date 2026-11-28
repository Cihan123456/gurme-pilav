import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getFirestore, doc, onSnapshot, getDocFromServer, setDoc } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';
export const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const ref = doc(db, 'menu', 'prices');
export const listenPrices = (next, error) => onSnapshot(ref, {includeMetadataChanges:true}, s => next(s.exists() ? s.data().prices : null, s.metadata.fromCache), error);
export async function readPrices(){const s=await getDocFromServer(ref);return s.exists()?s.data().prices:null;}
export async function writePrices(prices){await setDoc(ref,{prices});}

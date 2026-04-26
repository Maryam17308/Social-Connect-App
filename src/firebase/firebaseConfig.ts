import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';

// Native Firebase automatically uses google-services.json
export const db = firestore();
export const firebaseAuth = auth();
export const firebaseStorage = storage();
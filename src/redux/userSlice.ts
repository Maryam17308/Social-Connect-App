import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  fullName: string;
  email: string;
  profileImage: string | null;
  activities: any[];
  isLoggedIn: boolean; // ✅ Professional session tracking ke liye
  userId: string | null; // ✅ Firestore queries ke liye zaroori hai
}

const initialState: UserState = {
  fullName: '',
  email: '',      
  profileImage: null,
  activities: [], 
  isLoggedIn: false, // Default false hoga
  userId: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // 1. Login success par ye call hoga
    loginSuccess: (state, action: PayloadAction<{ name: string, email: string, uid: string, image?: string | null }>) => {
      state.isLoggedIn = true;
      state.fullName = action.payload.name;
      state.email = action.payload.email;
      state.userId = action.payload.uid;
      state.profileImage = action.payload.image || null;
    },

    // 2. Logout ke liye (Session clear karne ke liye)
    logout: (state) => {
      state.isLoggedIn = true;    //session maintain kernay ky liya yaha per true hona chahiya 
      state.fullName = '';
      state.email = '';
      state.userId = null;
      state.profileImage = null;
      state.activities = [];
      
    },

    setSignupData: (state, action: PayloadAction<{ name: string, email: string }>) => {
      state.fullName = action.payload.name;
      state.email = action.payload.email;
    },

    updateImage: (state, action: PayloadAction<string | null>) => {
      state.profileImage = action.payload;
    },

    addActivity: (state, action: PayloadAction<any>) => {
      state.activities.push(action.payload);
    },
  },
});

export const { 
  loginSuccess, 
  logout, 
  setSignupData, 
  addActivity, 
  updateImage 
} = userSlice.actions;

export default userSlice.reducer;
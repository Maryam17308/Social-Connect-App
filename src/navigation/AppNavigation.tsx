import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux'; //  Redux state check karne ke liye
import { RootState } from '../redux/store'; //  Store ki type

// Screens Imports
import LoginScreen from '../screens/login/LoginScreen';
import SignupScreen from '../screens/signup/SignupScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import TimeDetailScreen from '../screens/TimeDetail/TimeDetailScreen';
import TotalTimeEntryForm from '../screens/TotalTimeEntryForm/TTEntryForm';
import SettingsScreen from '../screens/Settings/SettingsScreen';
import EditProfileScreen from '../screens/editProfile/EditProfileScreen';
import EmployeeDirectory from '../screens/EmployeeDirectory/EmployeeDirectoryScreen';

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  //  Professional Logic: Redux se isLoggedIn status lein
  const { isLoggedIn } = useSelector((state: RootState) => state.user);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        //  Authenticated Stack: App kill hone par user direct yahan aayega
        <>
          <Stack.Screen name="HomeScreen" component={HomeScreen} />
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          <Stack.Screen name="EmployeeDirectory" component={EmployeeDirectory} />
          <Stack.Screen name="TimeDetailScreen" component={TimeDetailScreen} />
          <Stack.Screen name="TTEntryForm" component={TotalTimeEntryForm} />
          <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
          <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
        </>
      ) : (
        //  Auth Stack: Agar login nahi hai toh sirf ye screens dikhengi
        <>
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen name="SignupScreen" component={SignupScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigation;
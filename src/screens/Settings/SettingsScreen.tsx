import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, Image, StatusBar } from 'react-native';
import auth from '@react-native-firebase/auth';

// ✅ Naya Modular Firebase Imports
import { getFirestore, doc, onSnapshot, updateDoc } from '@react-native-firebase/firestore';

import Icon from 'react-native-vector-icons/Ionicons'; 
import { styles } from './Settings.styles';
// ✅ Sahi SafeAreaView import
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = ({ navigation }: any) => {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({ name: 'User', email: '', profileImage: null });

  // Firestore instance
  const db = getFirestore();

  useEffect(() => {
    const user = auth().currentUser;
    if (!user) return;

    // ✅ Modular Style Real-time Listener (onSnapshot)
    const userRef = doc(db, 'Users', user.uid);
    
    const unsubscribe = onSnapshot(userRef, (documentSnapshot) => {
      if (documentSnapshot.exists()) {
        const data = documentSnapshot.data();
        setUserData({
          name: data?.name || 'User',
          email: user.email || '',
          profileImage: data?.profileImage || null 
        });
      }
      setLoading(false);
    }, (error) => {
      console.error("Settings Fetch Error:", error);
      setLoading(false);
    });

    return () => unsubscribe(); 
  }, []);

  const handleChangeEmail = () => {
    Alert.prompt("Update Email", "Enter your new email address:", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Update", 
        onPress: async (newEmail: any) => { 
          if (newEmail && newEmail.includes('@')) {
            try {
              const user = auth().currentUser;
              if (user) {
                // Auth update
                await user.verifyBeforeUpdateEmail(newEmail);
                
                // ✅ Modular Firestore Update
                const userRef = doc(db, 'Users', user.uid);
                await updateDoc(userRef, { email: newEmail });
                
                Alert.alert("Link Sent", "Email verify karne ke liye link bhej diya gaya hai.");
              }
            } catch (error: any) {
              Alert.alert("Error", error.message);
            }
          }
        } 
      }
    ], "plain-text");
  };

  const handleLogout = async () => {
    try {
      await auth().signOut();
    } catch (error) {
      Alert.alert("Error", "Logout failed");
    }
  };

  if (loading) return <ActivityIndicator style={{flex: 1}} size="large" color="#0056FF" />;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="chevron-back" size={35} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <View style={styles.profileSection}>
        <View style={styles.circularProfileContainer}>
          {userData.profileImage ? (
            <Image source={{ uri: userData.profileImage }} style={styles.profileImage} />
          ) : (
            <View style={styles.profileInitialCircle}>
               <Text style={styles.profileInitialText}>{userData.name.charAt(0).toUpperCase()}</Text>
            </View>
          )}
        </View>
        <Text style={styles.profileName}>{userData.name}</Text>
      </View>
      
      <View style={styles.menuSection}>
        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('EditProfileScreen')}>
          <Text style={styles.menuItemText}>Edit Profile</Text>
          <Icon name="chevron-forward" size={20} color="#999" /> 
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={handleChangeEmail}>
          <Text style={styles.menuItemText}>Change Email Address</Text>
          <Icon name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>LOG OUT</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default SettingsScreen;
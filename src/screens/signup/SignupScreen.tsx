import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, SafeAreaView, ScrollView, ActivityIndicator, Image, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { styles } from './Signup.styles'; 
import { useDispatch } from 'react-redux';
import { setSignupData } from '../../redux/userSlice'; 
import auth from '@react-native-firebase/auth'; 
import firestore from '@react-native-firebase/firestore';

const SignupScreen = ({ navigation }: any) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); 
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [showPassword, setShowPassword] = useState(false); 
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const openEye = require('../../assets/openeye.png'); 
  const closeEye = require('../../assets/closeeye.png');

  const dispatch = useDispatch();

  const handleSignup = async () => {
    // Basic Validations
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setErrorMessage("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Password should be at least 6 characters.");
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      // 1. Firebase Auth User Creation
      const userCredential = await auth().createUserWithEmailAndPassword(email.trim(), password);
      const uid = userCredential.user.uid;

      // 2.  Firestore Save (Ab Dashboard par asli naam show hoga)
      await firestore().collection('Users').doc(uid).set({
        name: fullName,
        email: email.trim().toLowerCase(),
        uid: uid,
        createdAt: firestore.FieldValue.serverTimestamp(), // Professional server timestamp
      });

      // 3. Redux Update
      dispatch(setSignupData({ name: fullName, email: email }));
      
      Alert.alert("Success", "Account Created! Please Login.", [
        { text: "OK", onPress: () => navigation.navigate('LoginScreen') } 
      ]);

    } catch (firebaseError: any) {
      if (firebaseError.code === 'auth/email-already-in-use') {
        setErrorMessage("This email is already registered.");
      } else {
        setErrorMessage(firebaseError.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">     
          <View style={styles.content}>
            <View style={styles.headerSection}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Fill in your details to get started</Text>
            </View>
            
            <View style={styles.formArea}>
              {errorMessage && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              )}

              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Enter Name" 
                placeholderTextColor="#999"
                value={fullName}
                onChangeText={(text) => { setFullName(text); setErrorMessage(null); }}
              />

              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput 
                style={styles.input} 
                placeholder="example@mail.com" 
                placeholderTextColor="#999"
                keyboardType="email-address" 
                autoCapitalize="none"
                value={email}
                onChangeText={(text) => { setEmail(text); setErrorMessage(null); }}
              />

              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput 
                  style={styles.passwordInput} 
                  placeholder="********" 
                  placeholderTextColor="#999"
                  secureTextEntry={!showPassword} 
                  value={password}
                  onChangeText={(text) => { setPassword(text); setErrorMessage(null); }}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Image source={showPassword ? openEye : closeEye} style={styles.eyeIcon} />
                </TouchableOpacity>
              </View>

              <Text style={styles.inputLabel}>Confirm Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput 
                  style={styles.passwordInput} 
                  placeholder="Repeat Password" 
                  placeholderTextColor="#999"
                  secureTextEntry={!showConfirmPassword} 
                  value={confirmPassword}
                  onChangeText={(text) => { setConfirmPassword(text); setErrorMessage(null); }}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Image source={showConfirmPassword ? openEye : closeEye} style={styles.eyeIcon} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.button} onPress={handleSignup} disabled={isLoading}>
                {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>SIGN UP</Text>}
              </TouchableOpacity>

              <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('LoginScreen')}>
                <Text style={styles.linkText}>Already have an account? <Text style={styles.blueText}>Login</Text></Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;
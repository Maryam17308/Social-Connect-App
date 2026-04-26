import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput, 
  SafeAreaView, 
  StatusBar, 
  Alert, 
  ActivityIndicator, 
  ScrollView, 
  Image, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { styles } from './Login.styles'; 
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore'; 
import { useDispatch } from 'react-redux'; 
import { loginSuccess } from '../../redux/userSlice'; 

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch(); 

  const openEye = require('../../assets/openeye.png'); 
  const closeEye = require('../../assets/closeeye.png');

  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();
    
    if (!cleanEmail || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // 1. Firebase Auth login
      const userCredential = await auth().signInWithEmailAndPassword(
        cleanEmail, 
        password
      );

      if (userCredential.user) {
        const uid = userCredential.user.uid;

        // 2. Firestore se user data lana
        const userDoc = await firestore().collection('Users').doc(uid).get();

        let finalName = 'User'; 
        let finalImage = null;

        if (userDoc.exists()) { 
          const userData = userDoc.data();
          finalName = userData?.name || 'User';
          finalImage = userData?.profileImage || null;
        }

        // 3. ✅ REDUX UPDATE
        // Jaise hi ye dispatch hoga, AppNavigation khud switch ho jayegi
        dispatch(loginSuccess({ 
          name: finalName, 
          email: cleanEmail,
          uid: uid,
          image: finalImage
        }));

        // NOTE: Humne navigation.reset yahan se hata diya hai taake "Action RESET not handled" ka error na aaye.
      }

    } catch (error: any) {
      console.log("Login Error Code:", error.code); 
      Alert.alert('Login Error', 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            <View style={styles.headerSection}>
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>Login to access your account</Text>
            </View>
            
            <View style={styles.formArea}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput 
                style={styles.input} 
                placeholder="email@example.com" 
                placeholderTextColor="#999"
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address" 
                autoCapitalize="none" 
              />

              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput 
                  style={styles.passwordInput} 
                  placeholder="********" 
                  placeholderTextColor="#999"
                  secureTextEntry={!showPassword} 
                  value={password} 
                  onChangeText={setPassword} 
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Image source={showPassword ? openEye : closeEye} style={styles.eyeIcon} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>LOGIN</Text>}
              </TouchableOpacity>

              <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('SignupScreen')}>
                <Text style={styles.linkText}>Don't have an account? <Text style={styles.blueText}>Sign Up</Text></Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  SafeAreaView, 
  Alert, 
  ActivityIndicator, 
  Modal, 
  Pressable, 
  PermissionsAndroid, 
  Platform 
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { useDispatch } from 'react-redux'; // ✅ Redux Dispatch import kiya
import { updateImage } from '../../redux/userSlice'; // ✅ Apne slice ka sahi path check karein
import { styles } from './EditProfile.styles';

const EditProfileScreen = ({ navigation }: any) => {
  const dispatch = useDispatch(); // ✅ Dispatch initialize kiya
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      const user = auth().currentUser;
      if (user) {
        setEmail(user.email || '');
        try {
          const userDoc = await firestore().collection('Users').doc(user.uid).get();
          if (userDoc.exists()) { 
            const data = userDoc.data() as any;
            setName(data?.name || '');
            setProfileImage(data?.profileImage || null);
          }
        } catch (error) {
          console.log("Error loading profile:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    loadUserData();
  }, []);

  const imagePickerOptions: any = {
    mediaType: 'photo',
    quality: 0.1,
    includeBase64: true,
  };

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: "App Camera Permission",
            message: "App needs access to your camera to take a profile picture.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true; 
  };

  const handleCamera = async () => {
    setModalVisible(false);
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert("Permission Denied", "Camera access is required to take a photo.");
      return;
    }

    launchCamera(imagePickerOptions, (response) => {
      if (response.errorCode) {
        Alert.alert("Camera Error", response.errorMessage || "Unknown error occurred");
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        setProfileImage(`data:${asset.type};base64,${asset.base64}`);
      }
    });
  };

  const handleGallery = () => {
    setModalVisible(false);
    launchImageLibrary(imagePickerOptions, (response) => {
      if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        setProfileImage(`data:${asset.type};base64,${asset.base64}`);
      }
    });
  };

  const handleUpdate = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Name cannot be empty");
      return;
    }
    const user = auth().currentUser;
    if (user) {
      setIsUpdating(true);
      try {
        // 1. Firestore update
        await firestore().collection('Users').doc(user.uid).update({
          name: name.trim(),
          profileImage: profileImage, 
        });

        // 2. Redux Store update (Taake Home page foran update ho jaye)
        dispatch(updateImage(profileImage)); 

        Alert.alert("Success", "Profile Updated!", [{ text: "OK", onPress: () => navigation.goBack() }]);
      } catch (error) {
        
        Alert.alert("Error", "Update failed.");
      } finally {
        setIsUpdating(false);
      }
    }
  };

  if (loading) return <ActivityIndicator style={{flex: 1}} size="large" color="#0056FF" />;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="chevron-back" size={28} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{width: 40}} /> 
      </View>

      <View style={styles.imageSection}>
        <View style={styles.avatarWrapper}>
          <View style={styles.avatarContainer}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.avatarImage} />
            ) : (
              <View style={styles.profileInitialCircle}>
                <Text style={styles.profileInitialText}>{name ? name.charAt(0).toUpperCase() : 'U'}</Text>
              </View>
            )}
          </View>
          <TouchableOpacity style={styles.cameraBadge} onPress={() => setModalVisible(true)}>
            <Icon name="camera" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.changePhotoText}>Change Profile</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputWrapper}>
            <Icon name="person-outline" size={20} color="#0056FF" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={name} 
              onChangeText={setName} 
              placeholder="Enter your name" 
              placeholderTextColor="#999" 
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={[styles.inputWrapper, styles.disabledInputWrapper]}>
            <Icon name="mail-outline" size={20} color="#0056FF" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={email} 
              editable={false} 
            />
          </View>
        </View>

        <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate} disabled={isUpdating}>
          {isUpdating ? <ActivityIndicator color="#FFF" /> : <Text style={styles.updateBtnText}>Save Changes</Text>}
        </TouchableOpacity>
      </View>

      <Modal animationType="fade" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Profile Photo</Text>
            <View style={styles.modalOptionsRow}>
              <TouchableOpacity style={styles.modalOption} onPress={handleCamera}>
                <View style={[styles.iconBox, {backgroundColor: '#EBF2FF'}]}>
                    <Icon name="camera" size={30} color="#0056FF" />
                </View>
                <Text style={styles.optionLabel}>Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalOption} onPress={handleGallery}>
                <View style={[styles.iconBox, {backgroundColor: '#F0F0F0'}]}>
                    <Icon name="images" size={30} color="#333" />
                </View>
                <Text style={styles.optionLabel}>Gallery</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.closeBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

export default EditProfileScreen;
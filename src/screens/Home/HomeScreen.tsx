import React, { useEffect, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  ActivityIndicator, 
  TouchableOpacity, 
  TextInput, 
  StatusBar,
  Image,
  RefreshControl,
  LogBox 
} from 'react-native';

// ✅ Firebase Modular Imports
import auth from '@react-native-firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy 
} from '@react-native-firebase/firestore';

// ✅ Redux & Icons
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store'; // Aapka store type
import Icon from 'react-native-vector-icons/Ionicons'; 
import { styles } from './Home.styles';

// ✅ Sahi SafeAreaView import (Warnings khatam karne ke liye)
import { SafeAreaView } from 'react-native-safe-area-context';

// ✅ Specific warnings ko hide karne ke liye (Optional)
LogBox.ignoreLogs([
  'Firebase Namespaced API',
  'SafeAreaView has been deprecated'
]);

const HomeScreen = ({ navigation }: any) => {
  const [entries, setEntries] = useState<any[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false); 
  const [searchQuery, setSearchQuery] = useState('');
  const [displayName, setDisplayName] = useState('User');
  const [isAdmin, setIsAdmin] = useState(false);

  // ✅ Redux se profile image aur login status lena
  const { profileImage, isLoggedIn } = useSelector((state: RootState) => state.user);
  
  const db = getFirestore();

  const fetchData = async () => {
    try {
      const user = auth().currentUser;
      if (user) {
        // 1. User Role Check (Modular Style)
        const userRef = doc(db, 'Users', user.uid);
        const userDoc = await getDoc(userRef);
        
        const userData = userDoc.data();
        const userRole = userData?.role || 'user';
        
        setDisplayName(userData?.name || 'User');
        const checkAdmin = userRole === 'admin';
        setIsAdmin(checkAdmin);

        // 2. Entries Fetch Logic
        const entriesRef = collection(db, 'Entries');
        let finalQuery;

        if (checkAdmin) {
          finalQuery = query(entriesRef, orderBy('createdAt', 'desc'));
        } else {
          finalQuery = query(
            entriesRef, 
            where('userId', '==', user.uid), 
            orderBy('createdAt', 'desc')
          );
        }

        const querySnapshot = await getDocs(finalQuery);
        const data = querySnapshot.docs.map((document: any) => ({
          id: document.id,
          ...document.data(),
        }));
        
        setEntries(data);
        setFilteredEntries(data);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData();
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text.trim() === '') {
      setFilteredEntries(entries);
    } else {
      const filtered = entries.filter(item => 
        item.projectTitle?.toLowerCase().includes(text.toLowerCase()) || 
        item.userName?.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredEntries(filtered);
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      activeOpacity={0.7}
      onPress={() => navigation.navigate('TimeDetailScreen', { task: item })} 
      style={styles.modernCard}
    >
      <View style={[styles.cardIndicator, { backgroundColor: isAdmin ? '#007AFF' : '#34C759' }]} />
      <View style={styles.cardContent}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.userNameLabel}>{item.userName || 'Unknown'}</Text>
            <Text style={styles.projectTitle}>{item.projectTitle}</Text>
          </View>
          <View style={styles.timeBadge}>
            <Text style={styles.timeBadgeText}>{item.duration || '0'}hr</Text>
          </View>
        </View>
        <Text style={styles.descriptionText} numberOfLines={2}>{item.description}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.dateLabel}>{item.entryDate}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.headerContainer}>
        <View style={styles.topRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.dashboardTitle}>Dashboard</Text>
            {isAdmin && (
              <View style={styles.adminBadge}>
                <Text style={styles.adminBadgeText}>ADMIN</Text>
              </View>
            )}
          </View>
          <TouchableOpacity 
            style={styles.profileCircle} 
            onPress={() => navigation.navigate('SettingsScreen')}
          >
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={{ width: '100%', height: '100%', borderRadius: 50 }} />
            ) : (
              <Text style={styles.profileInitial}>
                {displayName !== 'User' ? displayName.charAt(0).toUpperCase() : '👤'}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <Text style={styles.welcomeText}>
          Welcome, <Text style={{ color: '#0056FF' }}>{displayName}</Text>
        </Text>

        <View style={styles.searchBarContainer}>
          <Icon name="search-outline" size={20} color="#0056FF" style={{ marginRight: 10 }} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search tasks..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      <Text style={styles.sectionHeader}>Activity History</Text>

      {loading && !refreshing ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filteredEntries}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#007AFF']} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={{ fontSize: 60 }}>📁</Text>
              <Text style={styles.emptyTextTitle}>No History Found</Text>
              <Text style={styles.emptyTextSub}>Swipe down to refresh or press + to start.</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('TTEntryForm')}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default HomeScreen;
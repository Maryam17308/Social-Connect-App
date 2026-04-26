import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, StatusBar } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import { styles } from './EmployeeDirectory.styles';

const EmployeeDirectory = ({ navigation }: any) => {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // "Entries" collection ka real-time data
    const unsubscribe = firestore()
      .collection('Entries')
      .onSnapshot(querySnapshot => {
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setEntries(data);
        setLoading(false);
      }, error => {
        console.error("Firestore Error: ", error);
        setLoading(false);
      });

    return () => unsubscribe();
  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.cardInfo}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>
            {item.userName ? item.userName.charAt(0).toUpperCase() : 'U'}
          </Text>
        </View>
        <View style={{ marginLeft: 15, flex: 1 }}>
          {/* Dashboard mapping ke mutabiq names */}
          <Text style={styles.nameText}>{item.userName || 'No Name'}</Text>
          <Text style={styles.roleText}>{item.projectTitle || 'No Project'}</Text>
        </View>
      </View>
      
      {/*  Navigation Fix: Screen name sahi hona chahiye */}
      <TouchableOpacity 
        style={styles.viewButton}
        onPress={() => navigation.navigate('TimeDetailScreen', { task: item })}
      >
        <Text style={styles.viewButtonText}>View</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FB" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Team Professionals</Text>
        <Text style={styles.subHeader}>{entries.length} Active Members</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={entries}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity style={styles.floatingGoBack} onPress={() => navigation.goBack()}>
        <Text style={styles.goBackText}>Go Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default EmployeeDirectory;
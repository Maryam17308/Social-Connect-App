import React from 'react';
import { View, Text, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { styles } from './Profile.styles';

const employeesData = Array.from({ length: 50 }, (_, i) => ({     //iss kee help sy ham apni flate list kee counting increase and decreas ker sakty hai 
  id: i.toString(),
  name: `Employee ${i + 1}`,
  role: i % 2 === 0 ? 'Full Stack Developer' : 'UI/UX Designer',
  email: `employee${i + 1}@company.com`,
  location: 'Pakistan',
}));

const ProfileScreen = ({ navigation }: any) => {
  const renderEmployeeCard = ({ item }: any) => (
    <View style={styles.workerCard}>
      <View style={styles.smallAvatar}>
        <Text style={{ fontSize: 25 }}>👤</Text>
      </View>
      <View style={styles.workerInfo}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardRole}>{item.role}</Text>
        
      </View>
      
      <TouchableOpacity 
        style={styles.viewBtn} 
        onPress={() => navigation.navigate('EmployeeDetail', { employee: item })}
      >
        <Text style={styles.viewBtnText}>View</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.backgroundImage}>
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>Employee Directory</Text>
        <Text style={styles.headerCount}>Total: 20 Professionals</Text>
      </View>

      <FlatList
        data={employeesData}
        renderItem={renderEmployeeCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity 
        style={styles.floatingBackButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Go Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ProfileScreen;
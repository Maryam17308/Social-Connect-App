import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { styles } from './TimeDetailScreen.styles';

const TimeDetailScreen = ({ route, navigation }: any) => {
  const item = route.params?.task || route.params?.item; 

  if (!item) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Data loading error or No item found.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{ color: 'blue', marginTop: 10 }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FB' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.userName}>{item.userName || 'No Name'}</Text>
          <Text style={styles.projectTitle}>{item.projectTitle || 'Untitled Project'}</Text>
          
          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Total Time (TT):</Text>
            <View style={styles.timeBadge}>
              <Text style={styles.timeText}>{item.duration || '0'} hr</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.valueText}>{item.entryDate || 'N/A'}</Text>
          </View>

          <Text style={styles.label}>Description / Summary:</Text>
          
          {/* Description ke liye ScrollView yahan add kiya gaya hai */}
          <View style={styles.descriptionBox}>
            <ScrollView 
              nestedScrollEnabled={true} // Taake main scroll ke andar ye scroll chale
              showsVerticalScrollIndicator={true}
            >
              <Text style={styles.descriptionText}>
                {item.description || 'No description provided.'}
              </Text>
            </ScrollView>
          </View>

          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Back to List</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TimeDetailScreen;
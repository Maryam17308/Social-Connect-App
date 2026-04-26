import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, StatusBar } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker'; 
import firestore from '@react-native-firebase/firestore'; 
import auth from '@react-native-firebase/auth'; 
import Icon from 'react-native-vector-icons/Ionicons'; //  Icon import kiya
import { styles } from './EntryForm.styles';

const TTEntryForm = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  
  // Time States
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timeString, setTimeString] = useState('00:00');

  // Date States
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateString, setDateString] = useState('Select Date');

  // Date Selection Logic
  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
      const formattedDate = `${selectedDate.getDate()}/${selectedDate.getMonth() + 1}/${selectedDate.getFullYear()}`;
      setDateString(formattedDate);
    }
  };

  // ✅ Total Time Logic
  const onTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const hours = selectedTime.getHours().toString().padStart(2, '0');
      const minutes = selectedTime.getMinutes().toString().padStart(2, '0');
      setTimeString(`${hours}:${minutes}`);
    }
  };

  const handleSubmit = async () => {
    const currentUser = auth().currentUser;

    if (name && title && summary && timeString !== '00:00' && dateString !== 'Select Date') {
      try {
        await firestore().collection('Entries').add({
          userId: currentUser?.uid, 
          userName: name,
          projectTitle: title,
          description: summary,
          duration: timeString, 
          entryDate: dateString,
          createdAt: firestore.FieldValue.serverTimestamp(), 
        });

        Alert.alert("Success", "Entry added successfully! ✅");
        navigation.goBack();
      } catch (error) {
        Alert.alert("Error", "Could not save entry.");
      }
    } else {
      Alert.alert("Error", "Please fill all fields and select a valid time.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/*  NEW PROFESSIONAL HEADER WITH BACK BUTTON */}
      <View style={styles.headerArea}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="chevron-back" size={25} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Entry</Text>
        <View style={{ width: 25 }} /> 
      </View>
      
      <ScrollView contentContainerStyle={styles.formBody}>
        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} placeholder="Enter Name" value={name} onChangeText={setName} />

        <Text style={styles.label}>Title</Text>
        <TextInput style={styles.input} placeholder="Project Name" value={title} onChangeText={setTitle} />

        <Text style={styles.label}>Summary</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="Work description..." 
          multiline value={summary} 
          onChangeText={setSummary} 
        />
       <View style={styles.row}>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Total Time</Text>
            <TouchableOpacity style={styles.input} onPress={() => setShowTimePicker(true)}>
              <Text style={{ color: timeString === '00:00' ? '#999' : '#000' }}>
                {timeString} hr : min
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.halfInput}>
            <Text style={styles.label}>Date</Text>
            <TouchableOpacity style={styles.input} onPress={() => setShowDatePicker(true)}>
              <Text style={{ color: dateString === 'Select Date' ? '#999' : '#000' }}>{dateString}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {showDatePicker && (
          <DateTimePicker value={date} mode="date" display="default" onChange={onDateChange} />
        )}

        {showTimePicker && (
          <DateTimePicker 
            value={new Date(new Date().setHours(0,0,0,0))} 
            mode="time" 
            is24Hour={true} 
            display="spinner" 
            onChange={onTimeChange} 
          />
        )}

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>SUBMIT ENTRY</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TTEntryForm;
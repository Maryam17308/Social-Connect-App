import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerArea: {
    backgroundColor: '#FFF',
    flexDirection: 'row',
    paddingTop: 30, 
    paddingBottom: 10,
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
 

backBtn: {
  padding: 35,
  
},
headerTitle: {
 fontSize: 20,
  marginTop: 5,
  paddingRight:100,
  padding:150,
  paddingVertical:25,
  paddingHorizontal:2,
  fontWeight: 'bold',
  color: '#1A1A1A',
},
  
  formBody: { 
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#555',
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#2974e3',
     elevation: 5,

    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#333',
    minHeight: 55,
    justifyContent: 'center',
  },
  textArea: {
    height: 120, 
    textAlignVertical: 'top',
    paddingTop: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  submitBtn: {
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 35,
    elevation: 5,
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  }
});
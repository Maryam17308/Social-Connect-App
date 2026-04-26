import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
        paddingBlockStart:120,

    backgroundColor: '#F8F9FB', // Professional Light Gray background
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  descriptionBox: {
  backgroundColor: '#F9F9F9',
  borderRadius: 12,
  padding: 12,
  height: 250, // ✅ Fixed height taake scroll nazar aaye
  borderWidth: 1,
  borderColor: '#EEEEEE',
  marginBottom: 30,
},
descriptionText: {
  fontSize: 15,
  lineHeight: 22,
  color: '#444444',
  paddingBottom: 10, // Thora gap niche ke liye
},
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5, // Android shadow
    marginTop: 10,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 4,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#666666',
    textAlign: 'center',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    width: '100%',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999999',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  valueText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  timeBadge: {
    backgroundColor: '#EBF2FF', // Soft blue background
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  timeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
  },
  descriptionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999999',
    marginTop: 10,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  
 
  backButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
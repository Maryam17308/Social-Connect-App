import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  backgroundImage: { 
    flex: 1, 
    backgroundColor: '#F5F5F5' // Light Gray Background
  },
  headerSection: { 
    marginTop: 60, 
    alignItems: 'center', 
    marginBottom: 20 
  },
  headerTitle: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#000000' // Black Text
  },
  headerCount: { 
    fontSize: 14, 
    color: '#666666' // Muted Gray for count
  },
  listContainer: { 
    paddingHorizontal: 20, 
    paddingBottom: 100 
  },
  workerCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF', // Solid White Card
    borderRadius: 20,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
    // Shadow for depth
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  smallAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E3F2FD', // Light Blue background for avatar
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007AFF', // Primary Blue border
  },
  workerInfo: { 
    flex: 1, 
    marginLeft: 15
  },
  cardName: { 
    fontSize: 17, 
    fontWeight: 'bold', 
    color: '#000000' // Black text
  },
  cardRole: { 
    fontSize: 12, 
    color: '#007AFF', // Primary Blue for Role
    fontWeight: '600'
  },
  viewBtn: {
    backgroundColor: '#007AFF', // Primary Blue Button '#007AFF'
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  viewBtnText: { 
    color: '#FFFFFF', // White text
    fontSize: 12, 
    fontWeight: 'bold' 
  },
  floatingBackButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#007AFF', // Black back button for contrast
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 25,
    elevation: 5,
  },
  backButtonText: { 
    color: '#FFFFFF', 
    fontWeight: 'bold' 
  }
});
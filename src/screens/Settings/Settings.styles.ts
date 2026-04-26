import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA', // Professional light background
  },
  //  1. Profile Section (Upper Part)
  profileSection: {
    alignItems: 'center',
    paddingVertical: 70,
    backgroundColor: '#007BFF',
    borderBottomLeftRadius: 460,
    borderBottomRightRadius: 460,
    // Soft shadow for the top card
        shadowColor: '#007AFF',

    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 90,
  },
  header: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 15,
  height: 50,
  backgroundColor: '#FFF',
},
headerTitle: {
  fontSize: 20,
  marginTop: 5,

  paddingVertical:2,
  paddingHorizontal:2,
  fontWeight: 'bold',
  color: '#1A1A1A',
},
backBtn: {
  padding: 5,
},
  circularProfileContainer: {
    width: 120,
    height: 120,
    borderRadius: 80,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#E1E8EE',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profileInitialCircle: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitialText: {
    fontSize: 48,
    fontWeight: '700',
    borderColor: '#007AFF', // Primary Blue border

  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#f2eeee',
    marginTop: 15,
  },
  profileEmail: {
    fontSize: 14,
    color: '#f4f5f6',
    marginTop: 5,
  },

  //  2. Menu Section (Middle Part)
  menuSection: {
    marginTop: 25,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 12,
    // Clean list shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 5,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#04080d',
  },
  chevronIcon: {
    fontSize: 20,
    color: '#CCC',
    fontWeight: '300',
  },

  // ✅ 3. Logout Button (Bottom Part)
  logoutButton: {
    marginTop: 'auto', // Pushes button to bottom
    marginBottom: 40,
    marginHorizontal: 25,
    backgroundColor: '#FFF',
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fa4747', // Subtle red tint
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#b61d18', // Professional Red
    letterSpacing: 1,
  },
});
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FE' // Halka sa blue-ish white premium feel ke liye
  },
  header: { 
    flexDirection: 'row', 
    height: 100,
    alignItems: 'center', 
    justifyContent: 'space-between',
    paddingHorizontal: 20, 
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  headerTitle: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: '#1A1A1A',
    letterSpacing: 0.5
  },
  backBtn: { 
    padding: 5 
  },
  imageSection: { 
    alignItems: 'center', 
    marginVertical: 35 
  },
  avatarWrapper: { 
    position: 'relative',
    // Avatar ke peeche ek subtle glow
    shadowColor: '#007BFF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 10,
  },
  avatarContainer: { 
    width: 125, 
    height: 125, 
    borderRadius: 62.5, 
    backgroundColor: '#FFFFFF', 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 4, 
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },
  avatarImage: { 
    width: '100%', 
    height: '100%',
    resizeMode: 'cover'
  },
  profileInitialCircle: { 
    flex: 1,
    width: '100%',
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#EBF2FF' 
  },
  profileInitialText: { 
    fontSize: 30, 
    color: '#0d0d0e', 
    fontWeight: 'bold' 
  },
  cameraBadge: { 
    position: 'absolute', 
    bottom: 5, 
    right: 5, 
    backgroundColor: '#007BFF', 
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    elevation: 5
  },
  changePhotoText: { 
    marginTop: 1, 
    color: '#09090a', 
    fontWeight: '700', 
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  form: { 
    paddingHorizontal: 25 
  },
  inputGroup: {
    marginBottom: 20
  },
  label: { 
    fontSize: 12, 
    color: '#0b0b0c', 
    marginBottom: 8, 
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 4
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF', 
    borderRadius: 16, 
    paddingHorizontal: 15,
    height: 58,
    borderWidth: 1, 
    borderColor: '#E5E5EA',
  },
  inputIcon: {
    marginRight: 10
  },
  input: { 
    flex: 1,
    fontSize: 16, 
    color: '#1C1C1E',
    fontWeight: '500'
  },
  disabledInputWrapper: { 
    backgroundColor: '#F2F2F7', 
    borderColor: '#F2F2F7'
  },
  updateBtn: { 
    backgroundColor: '#007BFF', 
    height: 58, 
    borderRadius: 18, 
    justifyContent: 'center',
    alignItems: 'center', 
    marginTop: 25, 
    elevation: 4,
    shadowColor: '#007BFF',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 }
  },
  updateBtnText: { 
    color: '#FFFFFF', 
    fontSize: 17, 
    fontWeight: '700' 
  },

  // ✅ Professional Modal Styles
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.4)', 
    justifyContent: 'flex-end' 
  },
  modalContent: { 
    backgroundColor: '#FFFFFF', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30, 
    padding: 30,
    paddingBottom: 40,
    alignItems: 'center' 
  },
  modalHandle: { 
    width: 40, 
    height: 5, 
    backgroundColor: '#E5E5EA', 
    borderRadius: 10, 
    marginBottom: 25 
  },
  modalTitle: { 
    fontSize: 20, 
    fontWeight: '700', 
    marginBottom: 30, 
    color: '#1A1A1A' 
  },
  modalOptionsRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    width: '100%', 
    marginBottom: 20 
  },
  modalOption: { 
    alignItems: 'center',
    width: 100
  },
  iconBox: { 
    width: 70, 
    height: 70, 
    borderRadius: 22, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 12,
    // Soft shadow for icons
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2
  },
  optionLabel: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#48484A' 
  },
  closeBtn: { 
    marginTop: 20,
    padding: 10
  },
  closeBtnText: { 
    color: '#FF3B30', 
    fontSize: 16, 
    fontWeight: '700' 
  }
});
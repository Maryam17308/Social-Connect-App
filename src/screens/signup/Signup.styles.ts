import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 20,
  },
  content: {
    paddingHorizontal: 25,
  },
  headerSection: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1C1E',
  },
  subtitle: {
    fontSize: 16,
    color: '#6C757D',
    marginTop: 5,
  },
  formArea: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 20,
    // Shadow for iOS/Android
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#495057',
    marginBottom: 8,
    marginTop: 15,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    height: 55,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#212529',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    height: 55,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: '#212529',
    height: '100%',
  },
  eyeIcon: {
    width: 22,
    height: 22,
    tintColor: '#ADB5BD',
  },
  errorBox: {
    backgroundColor: '#FFF5F5',
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#FF4D4D',
    marginBottom: 10,
  },
  errorText: {
    color: '#D00000',
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#007AFF',
    height: 58,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 15,
    color: '#6C757D',
  },
  blueText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});
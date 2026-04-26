import React from 'react';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
// ✅ persistor bhi import karein jo humne store.ts mein banaya tha
import { store, persistor } from './src/redux/store'; 
// ✅ PersistGate import karein
import { PersistGate } from 'redux-persist/integration/react';
import { ActivityIndicator, View} from 'react-native';

// Aapki Navigation file ka sahi naam (AppNavigation ya RootNavigation)
import AppNavigation from './src/navigation/AppNavigation';

function App() {
  return (
    // 1. Redux Provider: Global state ke liye
    <Provider store={store}>
      {/* 2. PersistGate: Session ko memory se load hone tak app ko hold rakhta hai */}
      <PersistGate loading={<LoadingUI />} persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer>
            <AppNavigation />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}


// Chota sa loading component jab tak data load ho raha ho
const LoadingUI = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator size="large" color="#0000ff" />
  </View>
);

export default App;
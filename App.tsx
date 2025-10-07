import React from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigation from './src/screens/HomeScreen'

const App: React.FC = () => {
  return (
    
    <SafeAreaProvider style={styles.container}>
      <AppNavigation />
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
});
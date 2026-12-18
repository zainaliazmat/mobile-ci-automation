import { useEffect, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Item } from './src/items';
import { DetailScreen } from './src/screens/DetailScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LoginScreen } from './src/screens/LoginScreen';

// shortcut: plain state instead of a navigation library, fine for 3 screens; switch to react-navigation if the app grows.
type Screen =
  | { name: 'login' }
  | { name: 'home' }
  | { name: 'detail'; item: Item };

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'login' });

  useEffect(() => {
    // Android hardware back: detail -> home; elsewhere let the OS handle it.
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen.name === 'detail') {
        setScreen({ name: 'home' });
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [screen]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.root}>
        {screen.name === 'login' && (
          <LoginScreen onLogin={() => setScreen({ name: 'home' })} />
        )}
        {screen.name === 'home' && (
          <HomeScreen
            onOpen={item => setScreen({ name: 'detail', item })}
            onLogout={() => setScreen({ name: 'login' })}
          />
        )}
        {screen.name === 'detail' && (
          <DetailScreen
            item={screen.item}
            onBack={() => setScreen({ name: 'home' })}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
});

export default App;

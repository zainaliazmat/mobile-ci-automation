import { useEffect, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Accounts, DEMO_ACCOUNTS, addAccount } from './src/auth';
import { Item } from './src/items';
import { DetailScreen } from './src/screens/DetailScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { SignupScreen } from './src/screens/SignupScreen';

// shortcut: plain state instead of a navigation library, fine for 4 screens; switch to react-navigation if the app grows.
type Screen =
  | { name: 'login'; email?: string; notice?: string }
  | { name: 'signup' }
  | { name: 'home' }
  | { name: 'detail'; item: Item };

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'login' });
  const [accounts, setAccounts] = useState<Accounts>(DEMO_ACCOUNTS);

  useEffect(() => {
    // Android hardware back: detail -> home, signup -> login; elsewhere let the OS handle it.
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen.name === 'detail') {
        setScreen({ name: 'home' });
        return true;
      }
      if (screen.name === 'signup') {
        setScreen({ name: 'login' });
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
          <LoginScreen
            accounts={accounts}
            initialEmail={screen.email}
            notice={screen.notice}
            onLogin={() => setScreen({ name: 'home' })}
            onSignup={() => setScreen({ name: 'signup' })}
          />
        )}
        {screen.name === 'signup' && (
          <SignupScreen
            accounts={accounts}
            onSignedUp={(email, password) => {
              setAccounts(current => addAccount(current, email, password));
              setScreen({
                name: 'login',
                email: email.trim(),
                notice: 'Account created, please log in',
              });
            }}
            onLogin={() => setScreen({ name: 'login' })}
          />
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

import { ComponentRef, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput } from 'react-native';
import { Accounts, validateLogin } from '../auth';
import { formStyles as styles } from '../formStyles';
import { colors } from '../theme';

type Props = {
  accounts: Accounts;
  initialEmail?: string;
  notice?: string;
  onLogin: () => void;
  onSignup: () => void;
};

export function LoginScreen({
  accounts,
  initialEmail = '',
  notice,
  onLogin,
  onSignup,
}: Props) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const submit = () => {
    const message = validateLogin(email, password, accounts);
    setError(message);
    if (!message) {
      onLogin();
    }
  };

  return (
    // "handled": taps on buttons go through; taps elsewhere close the keyboard.
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      testID="login-screen"
    >
      <Text style={styles.title} accessibilityRole="header">
        Sign in
      </Text>
      {notice && !error ? (
        <Text
          testID="login-notice"
          style={styles.notice}
          accessibilityLiveRegion="polite"
        >
          {notice}
        </Text>
      ) : null}
      <TextInput
        testID="email-input"
        accessibilityLabel="Email"
        placeholder="Email"
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
        submitBehavior="submit"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        ref={passwordRef}
        testID="password-input"
        accessibilityLabel="Password"
        placeholder="Password"
        placeholderTextColor={colors.muted}
        secureTextEntry
        returnKeyType="go"
        value={password}
        onChangeText={setPassword}
        onSubmitEditing={submit}
        style={styles.input}
      />
      {error ? (
        <Text
          testID="login-error"
          style={styles.error}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>
      ) : null}
      <Pressable
        testID="login-button"
        accessibilityRole="button"
        onPress={submit}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Log in</Text>
      </Pressable>
      <Pressable
        testID="signup-link"
        accessibilityRole="link"
        onPress={onSignup}
        style={styles.link}
      >
        <Text style={styles.linkText}>Create an account</Text>
      </Pressable>
    </ScrollView>
  );
}

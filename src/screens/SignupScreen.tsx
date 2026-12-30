import { ComponentRef, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput } from 'react-native';
import { Accounts, validateSignup } from '../auth';
import { formStyles as styles } from '../formStyles';
import { colors } from '../theme';

type Props = {
  accounts: Accounts;
  onSignedUp: (email: string, password: string) => void;
  onLogin: () => void;
};

export function SignupScreen({ accounts, onSignedUp, onLogin }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);

  const submit = () => {
    const message = validateSignup(email, password, confirm, accounts);
    setError(message);
    if (!message) {
      onSignedUp(email, password);
    }
  };

  return (
    // "handled": taps on buttons go through; taps elsewhere close the keyboard.
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      testID="signup-screen"
    >
      <Text style={styles.title} accessibilityRole="header">
        Create account
      </Text>
      <TextInput
        testID="signup-email-input"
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
        testID="signup-password-input"
        accessibilityLabel="Password"
        placeholder="Password (at least 6 characters)"
        placeholderTextColor={colors.muted}
        secureTextEntry
        textContentType="newPassword"
        returnKeyType="next"
        onSubmitEditing={() => confirmRef.current?.focus()}
        submitBehavior="submit"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <TextInput
        ref={confirmRef}
        testID="signup-confirm-input"
        accessibilityLabel="Confirm password"
        placeholder="Confirm password"
        placeholderTextColor={colors.muted}
        secureTextEntry
        textContentType="newPassword"
        returnKeyType="go"
        value={confirm}
        onChangeText={setConfirm}
        onSubmitEditing={submit}
        style={styles.input}
      />
      {error ? (
        <Text
          testID="signup-error"
          style={styles.error}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>
      ) : null}
      <Pressable
        testID="signup-button"
        accessibilityRole="button"
        onPress={submit}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Sign up</Text>
      </Pressable>
      <Pressable
        testID="login-link"
        accessibilityRole="link"
        onPress={onLogin}
        style={styles.link}
      >
        <Text style={styles.linkText}>Already have an account? Log in</Text>
      </Pressable>
    </ScrollView>
  );
}

import { useMemo } from 'react';
import { Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../../hooks';
import { strings } from '../../locales';
import { styles } from './styles';

export const LoginScreen = () => {
  const { login, isLoading, error } = useAuth();

  const isDisabled = useMemo(() => isLoading, [isLoading]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{strings.login.title}</Text>
        
        <TouchableOpacity 
          style={[styles.button, isDisabled && styles.buttonDisabled]} 
          onPress={login}
          disabled={isDisabled}
          activeOpacity={0.8}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>{strings.login.button}</Text>
          )}
        </TouchableOpacity>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{strings.common.error}: {error}</Text>
          </View>
        )}
      </View>
      <StatusBar style="light" />
    </View>
  );
};


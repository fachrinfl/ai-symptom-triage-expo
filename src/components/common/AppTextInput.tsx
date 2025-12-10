import React, { forwardRef } from 'react';
import { TextInput, Text, TextInputProps, View, StyleSheet } from 'react-native';

interface AppTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
}

export const AppTextInput = forwardRef<TextInput, AppTextInputProps>(({
  label,
  error,
  className = '',
  style,
  ...props
}, ref) => {
  return (
    <View className={`mb-md ${className}`} style={styles.container}>
      {label && (
        <Text className="text-text-primary font-medium text-sm mb-sm" style={styles.label}>
          {label}
        </Text>
      )}
      <TextInput
        ref={ref}
        className={`px-md py-md bg-surface border border-border rounded-md text-text-primary text-md ${
          error ? 'border-error' : ''
        }`}
        style={[
          inputStyles.input,
          error && inputStyles.inputError,
          style,
        ]}
        placeholderTextColor="#A0AEC0"
        {...props}
      />
      {error && (
        <Text className="text-error text-sm mt-xs" style={styles.error}>{error}</Text>
      )}
    </View>
  );
});

AppTextInput.displayName = 'AppTextInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: '#1A202C',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  error: {
    color: '#DC2626',
    fontSize: 14,
    marginTop: 4,
  },
});

const inputStyles = StyleSheet.create({
  input: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    fontSize: 16,
    color: '#1A202C',
  },
  inputError: {
    borderColor: '#DC2626',
  },
});


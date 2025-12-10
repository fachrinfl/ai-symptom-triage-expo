import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps, StyleSheet } from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface AppButtonProps extends Omit<TouchableOpacityProps, 'className'> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  loading?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const AppButton: React.FC<AppButtonProps> = ({
  variant = 'primary',
  children,
  loading = false,
  disabled,
  className = '',
  style,
  ...props
}) => {
  const baseClasses = 'px-xl py-md rounded-md items-center justify-center min-h-[44px]';
  
  const variantClasses = {
    primary: 'bg-accent',
    secondary: 'bg-transparent border-2 border-accent',
    ghost: 'bg-transparent',
  };

  const textClasses = {
    primary: 'text-white font-medium text-md',
    secondary: 'text-accent font-medium text-md',
    ghost: 'text-accent font-medium text-md',
  };

  const disabledClasses = 'opacity-50';

  const buttonStyles = [
    buttonStyle.base,
    variant === 'primary' && buttonStyle.primary,
    variant === 'secondary' && buttonStyle.secondary,
    variant === 'ghost' && buttonStyle.ghost,
    (disabled || loading) && buttonStyle.disabled,
    style,
  ];

  const textStyles = [
    textStyle.base,
    variant === 'primary' && textStyle.primary,
    variant === 'secondary' && textStyle.secondary,
    variant === 'ghost' && textStyle.ghost,
  ];

  return (
    <TouchableOpacity
      className={`${baseClasses} ${variantClasses[variant]} ${disabled || loading ? disabledClasses : ''} ${className}`}
      style={buttonStyles}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#FFFFFF' : '#2563EB'} />
      ) : typeof children === 'string' ? (
        <Text className={textClasses[variant]} style={textStyles}>{children}</Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};

const buttonStyle = StyleSheet.create({
  base: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  primary: {
    backgroundColor: '#2563EB',
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
});

const textStyle = StyleSheet.create({
  base: {
    fontSize: 16,
    fontWeight: '500',
  },
  primary: {
    color: '#FFFFFF',
  },
  secondary: {
    color: '#2563EB',
  },
  ghost: {
    color: '#2563EB',
  },
});


import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';

interface AppCardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export const AppCard: React.FC<AppCardProps> = ({
  children,
  className = '',
  style,
  ...props
}) => {
  return (
    <View
      className={`bg-surface rounded-lg p-lg border border-border shadow-sm ${className}`}
      style={[cardStyle.card, style]}
      {...props}
    >
      {children}
    </View>
  );
};

const cardStyle = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
});


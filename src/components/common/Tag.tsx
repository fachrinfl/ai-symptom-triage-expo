import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { RiskLevel } from '@/features/triage/types/triage';

interface TagProps {
  label: string;
  variant?: RiskLevel | 'default';
  className?: string;
}

export const Tag: React.FC<TagProps> = ({
  label,
  variant = 'default',
  className = '',
}) => {
  const variantStyles = {
    low: { bg: '#DCFCE7', text: '#16A34A' },
    medium: { bg: '#FFEDD5', text: '#F97316' },
    high: { bg: '#FEE2E2', text: '#DC2626' },
    default: { bg: '#DBEAFE', text: '#2563EB' },
  };

  const style = variantStyles[variant] || variantStyles.default;

  return (
    <View
      className={`px-md py-xs rounded-full ${className}`}
      style={[tagStyles.tag, { backgroundColor: style.bg }]}
    >
      <Text style={[tagStyles.text, { color: style.text }]}>
        {label}
      </Text>
    </View>
  );
};

const tagStyles = StyleSheet.create({
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  text: {
    fontSize: 13,
    fontWeight: '500',
  },
});


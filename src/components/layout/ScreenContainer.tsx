import React from 'react';
import { SafeAreaView, View, ViewProps, StyleSheet } from 'react-native';

interface ScreenContainerProps extends ViewProps {
  children: React.ReactNode;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <SafeAreaView className="flex-1 bg-bg" style={styles.safeArea}>
      <View className={`flex-1 px-lg ${className || ''}`} style={styles.container} {...props}>
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
});


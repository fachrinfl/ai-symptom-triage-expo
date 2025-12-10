import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface TriageHeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export const TriageHeader: React.FC<TriageHeaderProps> = ({
  title,
  showBack = true,
  onBack,
}) => {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <View className="flex-row items-center mb-lg">
      {showBack && (
        <TouchableOpacity
          onPress={handleBack}
          className="mr-md p-sm"
          activeOpacity={0.7}
        >
          <ChevronLeft size={24} color="#1A202C" />
        </TouchableOpacity>
      )}
      {title && (
        <Text className="text-text-primary text-xl font-semibold flex-1">
          {title}
        </Text>
      )}
    </View>
  );
};


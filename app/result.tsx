import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, RotateCcw } from 'lucide-react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { AppButton } from '@/components/common/AppButton';
import { StepIndicator } from '@/features/triage/components/StepIndicator';
import { RiskSummaryCard } from '@/features/triage/components/RiskSummaryCard';
import { useTriageContext } from '@/features/triage/context/TriageContext';

export default function ResultScreen() {
  const router = useRouter();
  const { result, resetTriage, state } = useTriageContext();
  
  const handleReset = () => {
    resetTriage();
    router.push('/');
  };

  const steps = [
    { id: 'basic-info', label: 'Basic Info', completed: true },
    { id: 'questions', label: 'Questions', completed: true },
    { id: 'result', label: 'Results', active: true, completed: true },
  ];

  if (!result) {
    return (
      <ScreenContainer>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No result available</Text>
          <AppButton variant="primary" onPress={handleReset} style={styles.button}>
            Start New Assessment
          </AppButton>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View style={styles.completionIcon}>
            <CheckCircle2 size={32} color="#16A34A" />
          </View>
          <Text style={styles.title}>Step 3: Assessment Complete</Text>
          <Text style={styles.subtitle}>
            Your risk assessment is ready
          </Text>
        </View>

        <StepIndicator steps={steps} currentStep={3} />

        <RiskSummaryCard result={result} />

        <View style={styles.actionsContainer}>
          <AppButton 
            variant="primary" 
            onPress={handleReset} 
            style={styles.primaryButton}
          >
            <View style={styles.buttonContent}>
              <RotateCcw size={18} color="#FFFFFF" />
              <Text style={styles.buttonText}>Start New Assessment</Text>
            </View>
          </AppButton>
          <AppButton 
            variant="secondary" 
            onPress={handleReset} 
            style={styles.secondaryButton}
          >
            <Text style={styles.secondaryButtonText}>Back to Home</Text>
          </AppButton>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#4A5568',
    marginBottom: 24,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  completionIcon: {
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#4A5568',
    textAlign: 'center',
  },
  actionsContainer: {
    marginTop: 8,
    gap: 12,
  },
  primaryButton: {
    width: '100%',
  },
  secondaryButton: {
    width: '100%',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  secondaryButtonText: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: '500',
  },
});


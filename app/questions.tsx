import React, { useEffect } from 'react';
import { 
  View, 
  ScrollView, 
  ActivityIndicator, 
  Text, 
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import { HelpCircle } from 'lucide-react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { ProgressIndicator } from '@/features/triage/components/ProgressIndicator';
import { StepIndicator } from '@/features/triage/components/StepIndicator';
import { QuestionCard } from '@/features/triage/components/QuestionCard';
import { useTriageContext } from '@/features/triage/context/TriageContext';

export default function QuestionsScreen() {
  const router = useRouter();
  const {
    currentQuestion,
    questions,
    state,
    submitAnswer,
  } = useTriageContext();
  
  useEffect(() => {
    if (state.currentStep === 'result') {
      router.push('/result');
    }
  }, [state.currentStep, router]);

  useEffect(() => {
    if (state.currentStep === 'questions' && !currentQuestion && !state.isLoading) {
    }
  }, [currentQuestion, state]);

  const totalSteps = questions.length || 3;
  const currentStep = state.currentQuestionIndex + 1;

  const handleAnswer = (answer: string) => {
    submitAnswer(answer);
  };

  const steps = [
    { id: 'basic-info', label: 'Basic Info', completed: true },
    { id: 'questions', label: 'Questions', active: true },
    { id: 'result', label: 'Results' },
  ];

  if (state.isLoading && !currentQuestion) {
    return (
      <ScreenContainer>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.loadingText}>Preparing your questions...</Text>
        </View>
      </ScreenContainer>
    );
  }

  if (!currentQuestion) {
    return (
      <ScreenContainer>
        <View style={styles.loadingContainer}>
          <Text style={styles.errorText}>No questions available</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <HelpCircle size={24} color="#2563EB" />
          </View>
          <Text style={styles.title}>Step 2: Assessment Questions</Text>
          <Text style={styles.subtitle}>
            Answer a few questions to help us assess your symptoms
          </Text>
        </View>

        <StepIndicator steps={steps} currentStep={2} />

        <ProgressIndicator
          currentStep={currentStep}
          totalSteps={totalSteps}
        />

        <QuestionCard
          question={currentQuestion}
          onAnswer={handleAnswer}
          isLoading={state.isLoading}
        />

        {state.error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{state.error}</Text>
          </View>
        )}
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#4A5568',
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  headerIcon: {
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
  errorContainer: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#DC2626',
    borderRadius: 10,
    padding: 12,
    marginTop: 16,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
  },
});


import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import { Question } from '../types/triage';
import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';

interface QuestionCardProps {
  question: Question;
  onAnswer: (answer: string) => void;
  isLoading?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onAnswer,
  isLoading = false,
}) => {
  const textInputRef = useRef<TextInput>(null);
  const [textAnswer, setTextAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleSubmit = () => {
    Keyboard.dismiss();
    if (question.type === 'text') {
      if (textAnswer.trim()) {
        onAnswer(textAnswer.trim());
        setTextAnswer('');
      }
    } else {
      if (selectedOption) {
        onAnswer(selectedOption);
        setSelectedOption(null);
      }
    }
  };

  const handleOptionSelect = (value: string) => {
    setSelectedOption(value);
    Keyboard.dismiss();
  };

  const canSubmit =
    question.type === 'text' ? textAnswer.trim().length > 0 : selectedOption !== null;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <AppCard style={styles.card}>
        <View style={styles.questionHeader}>
          <View style={styles.questionNumber}>
            <Text style={styles.questionNumberText}>?</Text>
          </View>
          <Text style={styles.questionText}>
            {question.text}
          </Text>
        </View>

        {question.type === 'text' ? (
          <TextInput
            ref={textInputRef}
            style={styles.textInput}
            placeholder="Type your answer here..."
            placeholderTextColor="#A0AEC0"
            multiline
            value={textAnswer}
            onChangeText={setTextAnswer}
            editable={!isLoading}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
            blurOnSubmit={true}
          />
        ) : (
          <View style={styles.optionsContainer}>
            {question.options?.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.option,
                  selectedOption === option.value && styles.optionSelected,
                ]}
                onPress={() => handleOptionSelect(option.value)}
                disabled={isLoading}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedOption === option.value && styles.optionTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

      <AppButton
        variant="primary"
        onPress={handleSubmit}
        disabled={!canSubmit || isLoading}
        loading={isLoading}
        style={styles.button}
      >
        <View style={styles.buttonContent}>
          <Text style={styles.buttonText}>Continue</Text>
          <ArrowRight size={18} color="#FFFFFF" />
        </View>
      </AppButton>
      </AppCard>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 0,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    gap: 12,
  },
  questionNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  questionNumberText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2563EB',
  },
  questionText: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
    lineHeight: 26,
  },
  textInput: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F7FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    fontSize: 16,
    color: '#1A202C',
    marginBottom: 20,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  optionsContainer: {
    marginBottom: 20,
    gap: 12,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  optionSelected: {
    borderColor: '#2563EB',
    backgroundColor: '#DBEAFE',
  },
  optionText: {
    fontSize: 16,
    color: '#1A202C',
  },
  optionTextSelected: {
    color: '#2563EB',
    fontWeight: '600',
  },
  button: {
    marginTop: 8,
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
});


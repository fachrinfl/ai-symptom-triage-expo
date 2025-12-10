import { triageService } from "@/lib/api/triageService";
import { useCallback, useState } from "react";
import {
  Answer,
  BasicInfo,
  Question,
  TriageFlowState,
  TriageResult,
} from "../types/triage";

export const useTriageFlow = () => {
  const [state, setState] = useState<TriageFlowState>({
    currentStep: "welcome",
    basicInfo: {},
    currentQuestionIndex: 0,
    answers: [],
    sessionId: null,
    isLoading: false,
    error: null,
  });

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);

  const startTriage = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: "basicInfo",
      basicInfo: {},
      answers: [],
      currentQuestionIndex: 0,
      sessionId: null,
      error: null,
    }));
    setCurrentQuestion(null);
    setResult(null);
    setQuestions([]);
  }, []);

  const submitBasicInfo = useCallback(async (info: BasicInfo) => {
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const { sessionId, firstQuestion } = await triageService.startTriage(
        info
      );

      setState((prev) => ({
        ...prev,
        basicInfo: info,
        sessionId,
        currentStep: "questions",
        currentQuestionIndex: 0,
        isLoading: false,
      }));

      setQuestions(firstQuestion ? [firstQuestion] : []);
      setCurrentQuestion(firstQuestion || null);
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error:
          error instanceof Error ? error.message : "Failed to start triage",
      }));
    }
  }, []);

  const submitAnswer = useCallback(
    async (answer: string) => {
      if (!currentQuestion || !state.basicInfo.mainSymptom || !state.sessionId)
        return;

      const newAnswer: Answer = {
        questionId: currentQuestion.id,
        questionText: currentQuestion.text,
        answer,
      };

      const updatedAnswers = [...state.answers, newAnswer];

      setState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
      }));

      try {
        const response = await triageService.getNextQuestion(
          state.sessionId,
          currentQuestion.id,
          answer
        );

        if (response.isFinished && response.result) {
          setResult(response.result);
          setState((prev) => ({
            ...prev,
            currentStep: "result",
            answers: updatedAnswers,
            isLoading: false,
          }));
        } else if (response.nextQuestion) {
          const nextIndex = state.currentQuestionIndex + 1;
          setCurrentQuestion(response.nextQuestion);
          setQuestions((prev) => [...prev, response.nextQuestion!]);
          setState((prev) => ({
            ...prev,
            currentQuestionIndex: nextIndex,
            answers: updatedAnswers,
            isLoading: false,
          }));
        } else {
          setState((prev) => ({
            ...prev,
            isLoading: false,
            error: "Unexpected response from server",
          }));
        }
      } catch (error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error:
            error instanceof Error
              ? error.message
              : "Failed to get next question",
        }));
      }
    },
    [currentQuestion, state]
  );

  const resetTriage = useCallback(() => {
    setState({
      currentStep: "welcome",
      basicInfo: {},
      currentQuestionIndex: 0,
      answers: [],
      sessionId: null,
      isLoading: false,
      error: null,
    });
    setCurrentQuestion(null);
    setResult(null);
    setQuestions([]);
  }, []);

  return {
    state,
    currentQuestion,
    result,
    questions,
    startTriage,
    submitBasicInfo,
    submitAnswer,
    resetTriage,
  };
};

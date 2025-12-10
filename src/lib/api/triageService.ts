import {
  BasicInfo,
  Question,
  TriageResult,
} from '@/features/triage/types/triage';
import {
  startTriage as apiStartTriage,
  getNextQuestion as apiGetNextQuestion,
  getTriageResult as apiGetTriageResult,
} from './triageApi';

export const triageService = {
  async startTriage(
    basicInfo: BasicInfo
  ): Promise<{ sessionId: string; firstQuestion?: Question }> {
    const response = await apiStartTriage(basicInfo);
    return {
      sessionId: response.session_id,
      firstQuestion: response.first_question,
    };
  },

  async getNextQuestion(
    sessionId: string,
    questionId: string,
    answer: string
  ): Promise<{ nextQuestion?: Question; isFinished: boolean; result?: TriageResult }> {
    const response = await apiGetNextQuestion(sessionId, {
      question_id: questionId,
      answer: answer,
    });

    return {
      nextQuestion: response.next_question,
      isFinished: response.is_finished,
      result: response.result,
    };
  },

  async getTriageResult(sessionId: string): Promise<TriageResult> {
    const response = await apiGetTriageResult(sessionId);
    return response.result;
  },
};


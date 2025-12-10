import {
  Answer,
  BasicInfo,
  Question,
  TriageResult,
} from "@/features/triage/types/triage";
import { API_CONFIG } from "../config/api";

export interface StartTriageResponse {
  session_id: string;
  first_question?: Question;
}

export interface NextQuestionResponse {
  next_question?: Question;
  is_finished: boolean;
  result?: TriageResult;
}

export interface TriageResultResponse {
  session_id: string;
  basic_info: BasicInfo;
  result: TriageResult;
  answers: Answer[];
  created_at: string;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = `API Error: ${response.status}`;
    try {
      const errorJson = JSON.parse(errorText);
      errorMessage = errorJson.detail || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

export async function startTriage(
  basicInfo: BasicInfo
): Promise<{ session_id: string; first_question?: Question }> {
  const response = await fetch(`${API_CONFIG.baseUrl}/api/triage/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      age: basicInfo.age,
      gender: basicInfo.gender,
      main_symptom: basicInfo.mainSymptom,
    }),
  });

  const data = await handleResponse<{
    session_id: string;
    first_question?: Question;
  }>(response);
  return {
    session_id: String(data.session_id),
    first_question: data.first_question,
  };
}

export async function getNextQuestion(
  sessionId: string,
  answer: { question_id: string; answer: string }
): Promise<{
  next_question?: Question;
  is_finished: boolean;
  result?: TriageResult;
}> {
  const response = await fetch(
    `${API_CONFIG.baseUrl}/api/triage/next-question`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session_id: sessionId,
        answer: answer,
      }),
    }
  );

  const data = await handleResponse<{
    next_question?: Question;
    is_finished: boolean;
    result?: {
      risk_level: string;
      confidence_score: number;
      explanations: string[];
    };
  }>(response);

  const result = data.result
    ? {
        riskLevel: data.result.risk_level as "low" | "medium" | "high",
        confidenceScore: data.result.confidence_score,
        explanations: data.result.explanations,
      }
    : undefined;

  return {
    next_question: data.next_question,
    is_finished: data.is_finished,
    result,
  };
}

export async function getTriageResult(
  sessionId: string
): Promise<TriageResultResponse> {
  const response = await fetch(
    `${API_CONFIG.baseUrl}/api/triage/result?session_id=${sessionId}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const data = await handleResponse<{
    session_id: string;
    basic_info: {
      age: number;
      gender: string;
      main_symptom: string;
    };
    result: {
      risk_level: string;
      confidence_score: number;
      explanations: string[];
    };
    answers: {
      question_id: string;
      question_text: string;
      answer: string;
    }[];
    created_at: string;
  }>(response);

  return {
    session_id: String(data.session_id),
    basic_info: {
      age: data.basic_info.age,
      gender: data.basic_info.gender as BasicInfo["gender"],
      mainSymptom: data.basic_info.main_symptom,
    },
    result: {
      riskLevel: data.result.risk_level as "low" | "medium" | "high",
      confidenceScore: data.result.confidence_score,
      explanations: data.result.explanations,
    },
    answers: data.answers.map((a) => ({
      questionId: a.question_id,
      questionText: a.question_text,
      answer: a.answer,
    })),
    created_at: data.created_at,
  };
}

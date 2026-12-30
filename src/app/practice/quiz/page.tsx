
"use client";

import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "@/components/layout/app-layout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, XCircle, RotateCcw, Play, Pause } from "lucide-react"; // Added Play, Pause
import { useToast } from "@/hooks/use-toast";

interface QuestionOption {
  id: string;
  label: string;
}
interface Question {
  id: string;
  question: string;
  options: QuestionOption[];
  correctId: string;
}

const QUESTIONS_DATA: Question[] = [
  {
    id: "q1",
    question: "What is a Contact in HubSpot?",
    options: [
      { id: "a", label: "A company record" },
      { id: "b", label: "An individual you communicate with" },
      { id: "c", label: "A group of deals" },
    ],
    correctId: "b",
  },
  {
    id: "q2",
    question: "Which list type updates automatically when criteria change?",
    options: [
      { id: "a", label: "Static List" },
      { id: "b", label: "Active List" },
      { id: "c", label: "Email Template" },
    ],
    correctId: "b",
  },
  {
    id: "q3",
    question: "A Workflow in HubSpot is used to:",
    options: [
      { id: "a", label: "Visually track deal stages" },
      { id: "b", label: "Automate actions based on criteria" },
      { id: "c", label: "Send one-off emails manually" },
    ],
    correctId: "b",
  },
  {
    id: "q4",
    question: "Which object represents potential revenue in a pipeline?",
    options: [
      { id: "a", label: "Sequence" },
      { id: "b", label: "Deal" },
      { id: "c", label: "Task" },
    ],
    correctId: "b",
  },
  {
    id: "q5",
    question: "An Email Template is:",
    options: [
      { id: "a", label: "A reusable email with placeholders" },
      { id: "b", label: "A type of contact list" },
      { id: "c", label: "A CRM pipeline" },
    ],
    correctId: "a",
  },
  {
    id: "q6",
    question: "What is a Pipeline in HubSpot?",
    options: [
      { id: "a", label: "A set of deal stages" },
      { id: "b", label: "A group of contacts" },
      { id: "c", label: "A type of workflow" },
    ],
    correctId: "a",
  },
  {
    id: "q7",
    question: "A Sequence is best described as:",
    options: [
      { id: "a", label: "Automatic company record updates" },
      { id: "b", label: "A series of follow-up emails and tasks" },
      { id: "c", label: "A list of marketing campaigns" },
    ],
    correctId: "b",
  },
  {
    id: "q8",
    question: "What is a Static List?",
    options: [
      { id: "a", label: "A list that never changes" },
      { id: "b", label: "A list that updates in real-time" },
      { id: "c", label: "An email template collection" },
    ],
    correctId: "a",
  },
  {
    id: "q9",
    question: "What does the Task object represent?",
    options: [
      { id: "a", label: "An email template" },
      { id: "b", label: "A follow-up reminder" },
      { id: "c", label: "A company record" },
    ],
    correctId: "b",
  },
  {
    id: "q10",
    question: "Which feature lets you track form submissions?",
    options: [
      { id: "a", label: "Landing Page" },
      { id: "b", label: "Form" },
      { id: "c", label: "Campaign" },
    ],
    correctId: "b",
  },
  {
    id: "q11",
    question: "What is a Company record in HubSpot?",
    options: [
      { id: "a", label: "An individual contact" },
      { id: "b", label: "A business or organization record" },
      { id: "c", label: "A set of email templates" },
    ],
    correctId: "b",
  },
  {
    id: "q12",
    question: "A Dashboard in HubSpot contains:",
    options: [
      { id: "a", label: "Reports and charts" },
      { id: "b", label: "Only contact lists" },
      { id: "c", label: "Email templates" },
    ],
    correctId: "a",
  },
  {
    id: "q13",
    question: "What is a Call-to-Action (CTA)?",
    options: [
      { id: "a", label: "A follow-up task" },
      { id: "b", label: "A button or link prompting an action" },
      { id: "c", label: "A type of workflow" },
    ],
    correctId: "b",
  },
  {
    id: "q14",
    question: "What does the Lifecycle Stage property indicate?",
    options: [
      { id: "a", label: "User login state" },
      { id: "b", label: "Stage of a contact in the buyer’s journey" },
      { id: "c", label: "Sequence progress" },
    ],
    correctId: "b",
  },
  {
    id: "q15",
    question: "Which object type lets you store custom business data?",
    options: [
      { id: "a", label: "Custom Object" },
      { id: "b", label: "Active List" },
      { id: "c", label: "Pipeline" },
    ],
    correctId: "a",
  },
];

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const PracticeQuizPage: React.FC = () => {
  const [randomizedQuestions, setRandomizedQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [timerActive, setTimerActive] = useState(false);
  const [retakeCount, setRetakeCount] = useState(0);
  const [currentlySpeakingQuestionId, setCurrentlySpeakingQuestionId] = useState<string | null>(null);
  const { toast } = useToast();

  const prepareQuiz = useCallback(() => {
    const shuffledQuestions = shuffleArray(QUESTIONS_DATA);
    const questionsWithOptionsShuffled = shuffledQuestions.map(q => ({
      ...q,
      options: shuffleArray(q.options),
    }));
    setRandomizedQuestions(questionsWithOptionsShuffled);
    setAnswers({});
    setTouched({});
    setSubmitted(false);
    setTimeLeft(600);
    setTimerActive(true);
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    setCurrentlySpeakingQuestionId(null);
  }, []);

  useEffect(() => {
    prepareQuiz();
  }, [prepareQuiz, retakeCount]); 

  const handleRestart = useCallback(() => {
    setRetakeCount(prev => prev + 1);
  }, []);
  
  useEffect(() => {
    if (!timerActive) return;

    if (timeLeft <= 0) {
      setTimerActive(false);
      toast({
        title: "Time's Up!",
        description: "The quiz will now restart.",
        variant: "destructive",
      });
      const timerId = setTimeout(() => {
        handleRestart();
      }, 2000); 
      return () => clearTimeout(timerId);
    }

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timerActive, timeLeft, toast, handleRestart]);

  const handleTogglePlayStopQuizQuestion = useCallback((questionId: string, textToSpeak: string) => {
    if (typeof window.speechSynthesis === 'undefined') {
        console.error("Speech synthesis not supported in this browser.");
        return;
    }

    if (currentlySpeakingQuestionId === questionId) {
        window.speechSynthesis.cancel();
        setCurrentlySpeakingQuestionId(null);
    } else {
        window.speechSynthesis.cancel(); // Stop any other speech
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.onstart = () => setCurrentlySpeakingQuestionId(questionId);
        utterance.onend = () => setCurrentlySpeakingQuestionId(null);
        utterance.onerror = (event) => {
            console.error("Speech synthesis error:", event);
            setCurrentlySpeakingQuestionId(null);
            // Optionally, show a toast error
        };
        window.speechSynthesis.speak(utterance);
    }
  }, [currentlySpeakingQuestionId]);

  useEffect(() => {
    // Cleanup: cancel speech synthesis if component unmounts or speaking ID changes unexpectedly
    return () => {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);


  const handleSelect = (qid: string, optionId: string) => {
    if (submitted) return;
    setAnswers((a) => ({ ...a, [qid]: optionId }));
    setTouched((t) => ({ ...t, [qid]: true }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerActive(false); 
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    setCurrentlySpeakingQuestionId(null);
  };

  const isCorrect = (q: Question) => answers[q.id] === q.correctId;
  
  const allAnswered = randomizedQuestions.length > 0 && randomizedQuestions.every((q) => answers[q.id]);
  const allCorrect = randomizedQuestions.length > 0 && randomizedQuestions.every((q) => isCorrect(q));


  return (
    <AppLayout>
      <div className="fixed top-20 right-6 bg-card p-3 rounded-lg shadow-lg z-50 border">
        <p className="text-lg font-mono text-primary tabular-nums">
          Time: {formatTime(timeLeft)}
        </p>
      </div>
      <div className="space-y-6 max-w-2xl mx-auto pt-12">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">HubSpot 101 Quiz</CardTitle>
            <CardDescription>
              Answer all questions to see your results. You have 10 minutes.
            </CardDescription>
            <p className="text-sm text-muted-foreground pt-1">Retakes: {retakeCount}</p>
          </CardHeader>
          <CardContent className="space-y-8">
            {randomizedQuestions.map((q) => (
              <div key={q.id}>
                <div className="flex items-center justify-between mb-2">
                    <p className="font-medium flex-1 pr-2">{q.question}</p>
                    <Button
                        onClick={() => handleTogglePlayStopQuizQuestion(q.id, q.question)}
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-primary flex-shrink-0"
                        aria-label={currentlySpeakingQuestionId === q.id ? `Stop audio for question` : `Play audio for question`}
                        disabled={submitted && currentlySpeakingQuestionId !== q.id} // Allow stopping if it's the one speaking
                    >
                        {currentlySpeakingQuestionId === q.id ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                </div>
                <RadioGroup
                  value={answers[q.id] || ""}
                  onValueChange={(val) => handleSelect(q.id, val)}
                  className="space-y-2"
                  disabled={submitted}
                >
                  {q.options.map((opt) => {
                    const isSelectedOption = answers[q.id] === opt.id;
                    const isWronglySelected = submitted && isSelectedOption && !isCorrect(q);
                    
                    return (
                      <div
                        key={opt.id}
                        className={`flex items-center p-3 rounded-md border transition-all
                          ${submitted && isCorrect(q) && q.correctId === opt.id ? "bg-green-100 border-green-400" : ""}
                          ${isWronglySelected ? "bg-red-100 border-red-400" : "border-muted"}
                          ${!submitted && isSelectedOption ? "bg-primary/10 border-primary" : ""}
                          ${submitted ? "cursor-not-allowed opacity-80" : "hover:border-primary/70 cursor-pointer"}`}
                      >
                        <RadioGroupItem
                          value={opt.id}
                          id={`${q.id}-${opt.id}`}
                          disabled={submitted}
                          className={`${isWronglySelected ? "border-red-500 text-red-500" : "" }
                                     ${submitted && isCorrect(q) && q.correctId === opt.id ? "border-green-600 text-green-600" : ""}`}
                        />
                        <label
                          htmlFor={`${q.id}-${opt.id}`}
                          className={`ml-3 flex-1 ${submitted ? "cursor-not-allowed" : "cursor-pointer"} 
                                     ${isWronglySelected ? "text-red-700" : ""}
                                     ${submitted && isCorrect(q) && q.correctId === opt.id ? "text-green-700 font-medium" : ""}`}
                        >
                          {opt.label}
                        </label>
                         {submitted && isCorrect(q) && q.correctId === opt.id && <CheckCircle2 className="h-5 w-5 text-green-600 ml-2" />}
                         {isWronglySelected && <XCircle className="h-5 w-5 text-red-600 ml-2" />}
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>
            ))}

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button
                onClick={handleSubmit}
                disabled={!allAnswered || submitted}
                className="w-full sm:flex-1"
              >
                Submit Answers
              </Button>
              {submitted && (
                <Button
                  onClick={handleRestart}
                  variant="outline"
                  className="w-full sm:flex-1"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Restart Quiz
                </Button>
              )}
            </div>

            {submitted && allCorrect && (
              <Alert variant="success" className="flex items-center mt-6">
                <CheckCircle2 className="mr-2 text-green-600" />
                <AlertDescription className="text-green-600">
                  🎉 You answered all {randomizedQuestions.length} questions correctly!
                </AlertDescription>
              </Alert>
            )}
            {submitted && !allCorrect && (
              <Alert variant="destructive" className="flex items-center mt-6">
                <XCircle className="mr-2 text-red-600" />
                <AlertDescription className="text-red-600">
                  Some answers are incorrect. Please review the highlighted questions and try again.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default PracticeQuizPage;

    

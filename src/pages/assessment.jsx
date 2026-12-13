
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AssessmentHeader from "../components/assessment/AssessmentHeader";
import AssessmentProgress from "../components/assessment/AssessmentProgress";
import QuestionCard from "../components/assessment/QuestionCard";
import AssessmentNavigation from "../components/assessment/AssessmentNavigation";
import AssessmentResults from "../components/assessment/AssessmentResults";
import { calculateCareerMatches } from "../Utils/careerMatching";

const assessmentSteps = [
  {
    title: "Personal Profile",
    questions: [
      {
        id: "education",
        title: "What is your current educational level?",
        description: "This helps us understand your academic background.",
        type: "single",
        options: [
          { value: "school", label: "School Student" },
          { value: "undergraduate", label: "Undergraduate Student" },
          { value: "postgraduate", label: "Postgraduate Student" },
          { value: "graduate", label: "Graduate" },
          { value: "working", label: "Working Professional" },
        ],
      },
    ],
  },
  {
    title: "Interests",
    questions: [
      {
        id: "interests",
        title: "Which areas interest you the most?",
        description: "Choose the fields you would enjoy learning and working in.",
        type: "multiple",
        options: [
          { value: "technology", label: "Technology & IT", description: "Software, websites, applications and technology." },
          { value: "data", label: "Data & Analytics", description: "Data analysis, statistics and insights." },
          { value: "business", label: "Business & Management", description: "Business strategy, leadership and planning." },
          { value: "creative", label: "Arts, Design & Media", description: "Visual design, creativity and communication." },
          { value: "healthcare", label: "Healthcare & Life Sciences", description: "Health, medicine and biological sciences." },
          { value: "engineering", label: "Engineering & Infrastructure", description: "Building, designing and solving technical problems." },
          { value: "education", label: "Education & Research", description: "Teaching, learning and discovering new ideas." },
          { value: "public_service", label: "Law & Public Service", description: "Law, governance and public administration." },
          { value: "hospitality", label: "Hospitality & Travel", description: "Tourism, events and customer experiences." },
          { value: "ai", label: "AI & Machine Learning", description: "Artificial intelligence and intelligent systems." },
        ],
      },
    ],
  },
  {
    title: "Skills & Strengths",
    questions: [
      {
        id: "skills",
        title: "Which skills describe your strengths?",
        description: "Select the skills you already have or enjoy developing.",
        type: "multiple",
        options: [
          { value: "problem_solving", label: "Problem Solving" },
          { value: "communication", label: "Communication" },
          { value: "creativity", label: "Creativity" },
          { value: "technical", label: "Technical Skills" },
          { value: "analytical", label: "Analytical Thinking" },
          { value: "leadership", label: "Leadership" },
          { value: "teamwork", label: "Teamwork" },
          { value: "research", label: "Research & Learning" },
          { value: "organization", label: "Organization & Planning" },
        ],
      },
    ],
  },
  {
    title: "Work Preferences",
    questions: [
      {
        id: "work_style",
        title: "What type of working environment do you prefer?",
        description: "Think about the environment in which you feel most productive.",
        type: "single",
        options: [
          { value: "independent", label: "Working independently" },
          { value: "team", label: "Working with a team" },
          { value: "hybrid", label: "A mix of independent and team work" },
          { value: "leadership", label: "Leading and managing people" },
          { value: "flexible", label: "A flexible working environment" },
        ],
      },
    ],
  },
  {
    title: "Career Goals",
    questions: [
      {
        id: "career_goal",
        title: "What matters most to you in your future career?",
        description: "Choose the factor that is most important to your career goals.",
        type: "single",
        options: [
          { value: "salary", label: "Good salary and financial stability" },
          { value: "growth", label: "Learning and career growth" },
          { value: "creativity", label: "Creativity and innovation" },
          { value: "impact", label: "Making a positive impact" },
          { value: "security", label: "Job security and stability" },
          { value: "flexibility", label: "Work-life balance and flexibility" },
          { value: "entrepreneurship", label: "Starting my own business" },
        ],
      },
    ],
  },
];

function Assessment() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = assessmentSteps[currentStep].questions[0];
  const selectedAnswer = answers[currentQuestion.id];

  const isAnswered = Array.isArray(selectedAnswer)
    ? selectedAnswer.length > 0
    : Boolean(selectedAnswer);

  // Calculate career recommendations from the user's answers.
  const careerResults = calculateCareerMatches(answers);

  const handleAnswer = (value) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion.id]: value,
    }));
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((previousStep) => previousStep - 1);
    }
  };

  const handleNext = () => {
    if (!isAnswered) return;

    if (currentStep < assessmentSteps.length - 1) {
      setCurrentStep((previousStep) => previousStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResults(false);
  };

  const handleExploreCareer = (career) => {
    navigate(`/careers/${career.slug || career.id}`);
  };

  return (
    <main className="min-h-screen bg-[#FAFAF5] pb-10 dark:bg-slate-950">
      {!showResults ? (
        <>
          <AssessmentHeader />

          <AssessmentProgress currentStep={currentStep} />

          <div className="mx-auto mt-6 max-w-4xl px-5 text-center">
            <p className="text-sm font-semibold text-[#27845A] dark:text-emerald-400">
              {assessmentSteps[currentStep].title}
            </p>
          </div>

          <QuestionCard
            question={currentQuestion}
            questionNumber={currentStep + 1}
            totalQuestions={assessmentSteps.length}
            selectedAnswer={selectedAnswer}
            onAnswer={handleAnswer}
          />

          <AssessmentNavigation
            currentStep={currentStep}
            totalSteps={assessmentSteps.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
            canContinue={isAnswered}
          />
        </>
      ) : (
        <AssessmentResults
          results={careerResults}
          onExploreCareer={handleExploreCareer}
          onRetake={handleRetake}
        />
      )}
    </main>
  );
}

export default Assessment;

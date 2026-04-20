"use client";

import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/Card";
import Badge from "@/components/Badge";
import { useState, useEffect } from "react";
import { LESSONS, getLessonById, type Lesson } from "@/lib/lessons";
import { QUIZZES, getQuizById, calculateScore, type Quiz } from "@/lib/quizzes";
import { INTERACTIVE_LESSONS, type InteractiveLesson } from "@/lib/interactiveLessons";
import InteractiveLessonViewer from "@/components/InteractiveLessonViewer";
import LearningProgress from "@/components/LearningProgress";

type Tab = "lessons" | "quizzes" | "contracts" | "interactive" | "progress";

export default function LearnPage() {
  const [activeTab, setActiveTab] = useState<Tab>("lessons");
  
  // Contract Analysis State
  const [contractText, setContractText] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadMethod, setUploadMethod] = useState<"text" | "file">("file");
  
  // Lesson State
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [readingProgress, setReadingProgress] = useState(0);
  const [checkedSections, setCheckedSections] = useState<Set<number>>(new Set());
  const [sectionQuizAnswers, setSectionQuizAnswers] = useState<Record<string, number>>({});
  const [sectionQuizSubmitted, setSectionQuizSubmitted] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set());
  
  // Quiz State
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizResults, setQuizResults] = useState<any>(null);
  const [quizProgress, setQuizProgress] = useState<any[]>([]);
  const [aiQuizzes, setAiQuizzes] = useState<any[]>([]);
  const [allQuizzes, setAllQuizzes] = useState<Quiz[]>(QUIZZES);
  const [generatingQuiz, setGeneratingQuiz] = useState(false);
  const userId = "demo-user"; // In production, get from auth

  // Interactive Lesson State
  const [selectedInteractiveLesson, setSelectedInteractiveLesson] = useState<InteractiveLesson | null>(null);
  const [learningProgress, setLearningProgress] = useState<any>(null);
  const [masterySkills, setMasterySkills] = useState<any[]>([]);
  const [badges, setBadges] = useState<any[]>([]);
  const [aiGeneratedLessons, setAiGeneratedLessons] = useState<InteractiveLesson[]>([]);
  const [allInteractiveLessons, setAllInteractiveLessons] = useState<InteractiveLesson[]>(INTERACTIVE_LESSONS);
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(new Set());
  const [aiGeneratedStaticLessons, setAiGeneratedStaticLessons] = useState<Lesson[]>([]);
  const [allStaticLessons, setAllStaticLessons] = useState<Lesson[]>(LESSONS);
  const [completionStatus, setCompletionStatus] = useState<any>(null);
  const [generatingAILesson, setGeneratingAILesson] = useState(false);
  const [isLessonComplete, setIsLessonComplete] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);

  // Track reading progress on scroll
  useEffect(() => {
    if (!selectedLesson) return;
    
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
      setReadingProgress(Math.min(scrollPercent, 100));
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedLesson]);
  
  // Reset checkmarks when lesson changes
  useEffect(() => {
    setCheckedSections(new Set());
    setReadingProgress(0);
    setSectionQuizAnswers({});
    setSectionQuizSubmitted(new Set());
    setIsLessonComplete(false);
    // Expand first section by default
    setExpandedSections(new Set([0]));
  }, [selectedLesson?.id]);

  // Check if lesson is complete (all sections read and all quizzes answered)
  useEffect(() => {
    if (!selectedLesson) {
      setIsLessonComplete(false);
      return;
    }
    
    const allSectionsRead = checkedSections.size === selectedLesson.content.sections.length;
    const totalQuizQuestions = selectedLesson.content.sections.reduce(
      (sum, section) => sum + section.quiz.length,
      0
    );
    const allQuizzesAnswered = Object.keys(sectionQuizAnswers).length === totalQuizQuestions;
    
    // Only mark as complete if both conditions are met and not already completed
    const isComplete = allSectionsRead && allQuizzesAnswered;
    setIsLessonComplete(isComplete && !completedLessonIds.has(selectedLesson.id));
  }, [checkedSections, sectionQuizAnswers, selectedLesson, completedLessonIds]);
  
  const toggleSectionCheck = (index: number) => {
    setCheckedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };
  
  const getSectionIcon = (index: number) => {
    const icons = ['📋', '💡', '⚡', '🎯', '🔍', '✨'];
    return icons[index % icons.length];
  };
  
  const toggleSectionExpand = (index: number) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const resetLearn = () => {
    setContractText("");
    setAnalysis(null);
    setSelectedLesson(null);
    setSelectedQuiz(null);
    setQuizAnswers([]);
    setQuizSubmitted(false);
    setQuizResults(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const analyzeContract = async () => {
    setLoading(true);
    try {
      let res;
      
      if (uploadMethod === "file" && uploadedFile) {
        const formData = new FormData();
        formData.append("file", uploadedFile);
        
        res = await fetch("/api/contracts/analyze", {
          method: "POST",
          body: formData,
        });
      } else {
        res = await fetch("/api/contracts/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: contractText }),
        });
      }
      
      const data = await res.json();
      if (res.ok) {
        setAnalysis(data);
      } else {
        alert(data.error || "Failed to analyze contract");
      }
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Failed to analyze contract. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...quizAnswers];
    newAnswers[questionIndex] = answerIndex;
    setQuizAnswers(newAnswers);
  };
  
  const submitQuiz = async () => {
    if (selectedQuiz) {
      const results = calculateScore(selectedQuiz, quizAnswers);
      setQuizResults(results);
      setQuizSubmitted(true);
      
      // Save progress to database
      try {
        await fetch("/api/quiz/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            quizId: selectedQuiz.id,
            score: results.score,
            passed: results.passed,
            answers: quizAnswers,
          }),
        });
        
        // Refresh progress
        await fetchQuizProgress();
        
        // Check if all quizzes are passed
        await checkAndGenerateNewQuiz();
      } catch (error) {
        console.error("Failed to save quiz progress:", error);
      }
    }
  };
  
  const fetchQuizProgress = async () => {
    try {
      const res = await fetch(`/api/quiz/progress?userId=${userId}`);
      const data = await res.json();
      setQuizProgress(data);
      
      // After fetching quiz progress, check if all content is complete
      await checkCompletionStatus();
    } catch (error) {
      console.error("Failed to fetch quiz progress:", error);
    }
  };

  const saveLessonProgress = async () => {
    if (!selectedLesson) return;
    
    setSavingProgress(true);
    console.log("Saving lesson progress for:", selectedLesson.id);
    console.log("Sections read:", Array.from(checkedSections));
    console.log("Quiz answers:", sectionQuizAnswers);
    
    try {
      const response = await fetch("/api/lessons/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          lessonId: selectedLesson.id,
          sectionsRead: Array.from(checkedSections),
          quizAnswers: sectionQuizAnswers,
          completed: true,
        }),
      });
      
      const data = await response.json();
      console.log("Save response:", data);
      
      if (response.ok && data.success) {
        // Update local state
        const newCompletedIds = new Set([...completedLessonIds, selectedLesson.id]);
        setCompletedLessonIds(newCompletedIds);
        setIsLessonComplete(false);
        
        // Refresh lesson progress from backend
        await fetchLessonProgress();
        
        // Check if all lessons and quizzes are now complete
        await checkCompletionStatus();
        
        alert(`✅ Lesson "${selectedLesson.title}" completed and saved!\n\nGreat job! ${newCompletedIds.size}/6 lessons completed.`);
      } else {
        console.error("Save failed:", data);
        alert(`Failed to save lesson progress: ${data.error || "Unknown error"}\n\nDetails: ${data.details || "Check console"}`);
      }
    } catch (error) {
      console.error("Failed to save lesson progress:", error);
      alert(`Failed to save lesson progress: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSavingProgress(false);
    }
  };

  const checkCompletionStatus = async () => {
    try {
      const res = await fetch(`/api/lessons/check-completion?userId=${userId}`);
      const status = await res.json();
      console.log("Completion status updated:", status);
      setCompletionStatus(status);
      
      // If all lessons and quizzes are complete, trigger AI lesson generation
      if (status.allCompleted && !generatingAILesson && aiGeneratedStaticLessons.length === 0) {
        await generateAILesson();
      }
    } catch (error) {
      console.error("Failed to check completion status:", error);
    }
  };

  const generateAILesson = async () => {
    setGeneratingAILesson(true);
    try {
      const res = await fetch("/api/lessons/generate-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      
      const data = await res.json();
      
      if (data.success && data.lesson) {
        alert(`🎉 Congratulations! You've completed all foundational lessons and quizzes!\n\n🤖 NEW AI-GENERATED LESSON CREATED!\n\n"${data.lesson.title}"\n\nThis advanced lesson is personalized based on your performance. Click OK to view it!`);
        
        // Add the new AI lesson to the list
        setAiGeneratedStaticLessons([data.lesson]);
        setAllStaticLessons([...LESSONS, data.lesson]);
        
        // Automatically select the new lesson
        setSelectedLesson(data.lesson);
      }
    } catch (error) {
      console.error("Failed to generate AI lesson:", error);
      alert("Failed to generate new AI lesson. Please try again.");
    } finally {
      setGeneratingAILesson(false);
    }
  };

  const fetchAIStaticLessons = async () => {
    try {
      const res = await fetch(`/api/lessons/generate-ai?userId=${userId}`);
      const data = await res.json();
      
      if (Array.isArray(data) && data.length > 0) {
        setAiGeneratedStaticLessons(data);
        setAllStaticLessons([...LESSONS, ...data]);
      }
    } catch (error) {
      console.error("Failed to fetch AI static lessons:", error);
    }
  };

  const fetchLessonProgress = async () => {
    try {
      const res = await fetch(`/api/lessons/progress?userId=${userId}`);
      const data = await res.json();
      
      if (Array.isArray(data)) {
        const completedIds = data
          .filter((progress: any) => progress.completed)
          .map((progress: any) => progress.lessonId);
        setCompletedLessonIds(new Set(completedIds));
      }
    } catch (error) {
      console.error("Failed to fetch lesson progress:", error);
    }
  };

  const fetchInteractiveProgress = async () => {
    try {
      const res = await fetch(`/api/learn/interactive?userId=${userId}`);
      const data = await res.json();
      setLearningProgress(data.learningProgress);
      setMasterySkills(data.masterySkills);
      setBadges(data.badges);
      
      // Track completed lessons
      if (data.lessonProgress && Array.isArray(data.lessonProgress)) {
        const completedIds = data.lessonProgress
          .filter((lesson: any) => lesson.completed)
          .map((lesson: any) => lesson.lessonId);
        setCompletedLessonIds(new Set(completedIds));
      }
    } catch (error) {
      console.error("Failed to fetch interactive progress:", error);
    }
  };

  const fetchAIGeneratedLessons = async () => {
    try {
      const res = await fetch(`/api/learn/generated?userId=${userId}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setAiGeneratedLessons(data);
        setAllInteractiveLessons([...INTERACTIVE_LESSONS, ...data]);
      }
    } catch (error) {
      console.error("Failed to fetch AI-generated lessons:", error);
    }
  };

  const handleCompleteInteractiveLesson = async (xpEarned: number, exploredClauses: string[], decisions: Record<string, string>) => {
    if (!selectedInteractiveLesson) return;

    try {
      setGeneratingQuiz(true); // Show loading state
      
      const res = await fetch("/api/learn/interactive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          lessonId: selectedInteractiveLesson.id,
          exploredClauses,
          decisions,
          xpEarned,
          masterySkills: selectedInteractiveLesson.masterySkills,
        }),
      });

      const data = await res.json();
      
      // Update local state
      setLearningProgress(data.learningProgress);
      
      // Refresh all progress data
      await fetchInteractiveProgress();
      
      // Trigger AI lesson generation based on performance (WAIT for it to complete)
      const newLessonData = await generatePersonalizedLesson(selectedInteractiveLesson.id);
      
      // Show success message AFTER generation completes
      if (newLessonData && newLessonData.lesson) {
        alert(`🎉 Lesson Complete! You earned ${xpEarned} XP!\n\n🎯 NEW PERSONALIZED LESSON CREATED!\n\n"${newLessonData.lesson.title}"\n\nFocus: ${newLessonData.insights.recommendedFocus}\n\nClick OK to start your new lesson!`);
        
        // Automatically select the new AI-generated lesson
        setSelectedInteractiveLesson(newLessonData.lesson);
      } else {
        alert(`🎉 Lesson Complete! You earned ${xpEarned} XP!`);
        // Return to lesson list if no new lesson was generated
        setSelectedInteractiveLesson(null);
      }
    } catch (error) {
      console.error("Failed to complete lesson:", error);
      alert("Failed to save lesson progress. Please try again.");
    } finally {
      setGeneratingQuiz(false);
    }
  };

  const generatePersonalizedLesson = async (completedLessonId: string) => {
    try {
      const res = await fetch("/api/learn/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          completedLessonId,
        }),
      });

      if (!res.ok) {
        console.error("AI generation failed with status:", res.status);
        const errorData = await res.json();
        console.error("Error details:", errorData);
        return null;
      }

      const data = await res.json();
      
      if (data.lesson) {
        // Refresh AI-generated lessons
        await fetchAIGeneratedLessons();
        
        // Add notification about new lesson to the success message
        return data;
      }
      
      return null;
    } catch (error) {
      console.error("Failed to generate personalized lesson:", error);
      // Don't throw error - lesson completion should still succeed
      return null;
    }
  };

  const resetLesson = async (lessonId: string) => {
    if (!confirm("Reset this lesson? This will allow you to complete it again and trigger AI lesson generation.")) {
      return;
    }
    
    try {
      const res = await fetch("/api/learn/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, lessonId }),
      });

      if (res.ok) {
        alert("✅ Lesson reset! You can now complete it again.");
        // Reload page to ensure UI updates
        window.location.reload();
      } else {
        alert("Failed to reset lesson");
      }
    } catch (error) {
      console.error("Failed to reset lesson:", error);
      alert("Failed to reset lesson");
    }
  };

  const cleanupAILessons = async () => {
    if (!confirm("Remove all AI-generated lessons? This will delete duplicate lessons created during testing. You can regenerate them by completing lessons again.")) {
      return;
    }
    
    try {
      setGeneratingQuiz(true); // Show loading state
      
      const res = await fetch("/api/learn/cleanup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      const data = await res.json();
      
      if (res.ok) {
        alert(`✅ Cleaned up ${data.count} AI-generated lessons! Page will reload.`);
        // Force reload
        setTimeout(() => {
          window.location.href = window.location.href;
        }, 100);
      } else {
        alert("Failed to cleanup lessons");
        setGeneratingQuiz(false);
      }
    } catch (error) {
      console.error("Failed to cleanup lessons:", error);
      alert("Failed to cleanup lessons");
      setGeneratingQuiz(false);
    }
  };
  
  const fetchAIQuizzes = async () => {
    try {
      const res = await fetch("/api/quiz/generate");
      const data = await res.json();
      
      // Check if data is an array before processing
      if (Array.isArray(data)) {
        setAiQuizzes(data);
        
        // Merge AI quizzes with static quizzes
        const aiQuizzesFormatted = data.map((q: any) => ({
          id: q.id,
          title: q.title,
          category: q.category,
          difficulty: q.difficulty,
          passingScore: q.passingScore,
          questions: q.questions,
        }));
        setAllQuizzes([...QUIZZES, ...aiQuizzesFormatted]);
      } else {
        console.warn("AI quizzes API did not return an array:", data);
        setAiQuizzes([]);
        setAllQuizzes(QUIZZES);
      }
    } catch (error) {
      console.error("Failed to fetch AI quizzes:", error);
      setAiQuizzes([]);
      setAllQuizzes(QUIZZES);
    }
  };
  
  const checkAndGenerateNewQuiz = async () => {
    // Check if all quizzes are passed
    const passedQuizIds = quizProgress.filter(p => p.passed).map(p => p.quizId);
    const allPassed = allQuizzes.every(q => passedQuizIds.includes(q.id));
    
    if (allPassed && !generatingQuiz) {
      await generateNewQuiz();
    }
  };
  
  const generateNewQuiz = async () => {
    setGeneratingQuiz(true);
    try {
      const categories = ["contracts", "negotiation", "compliance", "business", "marketing"];
      const difficulties = ["easy", "medium", "hard"];
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
      
      const res = await fetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: randomCategory,
          difficulty: randomDifficulty,
        }),
      });
      
      const newQuiz = await res.json();
      setAllQuizzes(prev => [...prev, newQuiz]);
    } catch (error) {
      console.error("Failed to generate quiz:", error);
    } finally {
      setGeneratingQuiz(false);
    }
  };
  
  const isQuizPassed = (quizId: string) => {
    if (!Array.isArray(quizProgress)) return false;
    return quizProgress.some(p => p.quizId === quizId && p.passed);
  };
  
  const getQuizScore = (quizId: string) => {
    if (!Array.isArray(quizProgress)) return null;
    const progress = quizProgress.find(p => p.quizId === quizId);
    return progress ? progress.score : null;
  };

  useEffect(() => {
    fetchQuizProgress();
    fetchInteractiveProgress();
    fetchAIGeneratedLessons();
    fetchAIQuizzes();
    fetchAIStaticLessons();
    fetchLessonProgress();
    checkCompletionStatus();
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": case "easy": return "success";
      case "intermediate": case "medium": return "warning";
      case "advanced": case "hard": return "danger";
      default: return "default";
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Agent Academy</h1>
            <p className="text-gray-400 mt-2">
              Master the skills you need to succeed as a sports agent
            </p>
          </div>
          {(contractText || analysis || selectedLesson || selectedQuiz) && (
            <button
              onClick={resetLearn}
              className="px-6 py-2 bg-gradient-to-r from-gray-700 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-500 transition font-semibold"
            >
              ← Back
            </button>
          )}
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 border-b border-gray-700">
          <button
            onClick={() => {
              setActiveTab("lessons");
              setSelectedLesson(null);
            }}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "lessons"
                ? "text-agent-cyan border-b-2 border-agent-cyan"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            📚 Lessons
          </button>
          <button
            onClick={() => {
              setActiveTab("quizzes");
              setSelectedQuiz(null);
              setQuizAnswers([]);
              setQuizSubmitted(false);
              setQuizResults(null);
            }}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "quizzes"
                ? "text-agent-cyan border-b-2 border-agent-cyan"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            ✅ Quizzes
          </button>
          <button
            onClick={() => {
              setActiveTab("contracts");
              setContractText("");
              setAnalysis(null);
            }}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "contracts"
                ? "text-agent-cyan border-b-2 border-agent-cyan"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            📄 Contract Analysis
          </button>
          <button
            onClick={() => {
              setActiveTab("interactive");
              setSelectedInteractiveLesson(null);
            }}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "interactive"
                ? "text-agent-cyan border-b-2 border-agent-cyan"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            🎯 Interactive Lessons
          </button>
          <button
            onClick={() => setActiveTab("progress")}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "progress"
                ? "text-agent-cyan border-b-2 border-agent-cyan"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            📊 Progress
          </button>
        </div>

        {/* Lessons Tab */}
        {activeTab === "lessons" && !selectedLesson && (
          <div className="space-y-6">
            {/* Completion Status Banner */}
            {completionStatus && (
              <Card title="">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white">📊 Your Progress</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-sm text-gray-400">Lessons Completed</p>
                      <p className="text-2xl font-bold text-agent-cyan">
                        {completionStatus.completedLessons}/{completionStatus.totalLessons}
                      </p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-sm text-gray-400">Quizzes Passed</p>
                      <p className="text-2xl font-bold text-agent-cyan">
                        {completionStatus.passedQuizzes}/{completionStatus.totalQuizzes}
                      </p>
                    </div>
                  </div>
                  {completionStatus.allCompleted && (
                    <div className="bg-gradient-to-r from-green-500/20 to-agent-cyan/20 border border-green-500/30 rounded-lg p-3">
                      <p className="text-green-400 font-semibold">
                        🎉 All foundational content completed! AI-generated lessons are now available.
                      </p>
                    </div>
                  )}
                  {!completionStatus.allCompleted && (
                    <div className="bg-agent-blue/10 border border-agent-blue/30 rounded-lg p-3">
                      <p className="text-gray-300 text-sm">
                        Complete all 6 lessons and pass their quizzes to unlock AI-generated personalized lessons!
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allStaticLessons.map((lesson) => {
                const isCompleted = completedLessonIds.has(lesson.id);
                const isAIGenerated = !LESSONS.find(l => l.id === lesson.id);
                
                return (
                  <Card key={lesson.id} title="">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-white">{lesson.title}</h3>
                          {isAIGenerated && (
                            <span className="text-xs text-purple-400 font-semibold">🤖 AI-Generated</span>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge variant={getDifficultyColor(lesson.difficulty)}>
                            {lesson.difficulty}
                          </Badge>
                          {isCompleted && (
                            <span className="text-xs text-green-400 font-semibold">✓ Done</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <span>⏱️ {lesson.duration}</span>
                        <span>•</span>
                        <span className="capitalize">{lesson.category}</span>
                      </div>
                      <p className="text-sm text-gray-400">{lesson.content.introduction.substring(0, 120)}...</p>
                      <button
                        onClick={() => setSelectedLesson(lesson)}
                        className="w-full bg-gradient-to-r from-agent-blue to-agent-cyan text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
                      >
                        {isCompleted ? 'Review Lesson' : 'Start Lesson'}
                      </button>
                    </div>
                  </Card>
                );
              })}
            </div>
            
            {generatingAILesson && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <Card title="">
                  <div className="text-center space-y-4 p-6">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-agent-cyan mx-auto"></div>
                    <h3 className="text-xl font-bold text-white">Generating Your Personalized Lesson...</h3>
                    <p className="text-gray-400">
                      Our AI is analyzing your performance and creating a custom advanced lesson just for you!
                    </p>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}
        
        {/* Lesson Detail View */}
        {activeTab === "lessons" && selectedLesson && (
          <div className="space-y-6">
            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-50">
              <div 
                className="h-full bg-gradient-to-r from-agent-blue to-agent-cyan transition-all duration-300"
                style={{ width: `${readingProgress}%` }}
              />
            </div>
            
            <Card title="">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">{selectedLesson.title}</h2>
                  <div className="flex items-center gap-2">
                    <Badge variant={getDifficultyColor(selectedLesson.difficulty)}>
                      {selectedLesson.difficulty}
                    </Badge>
                    <Badge variant="default">{selectedLesson.duration}</Badge>
                  </div>
                </div>
                <p className="text-gray-300">{selectedLesson.content.introduction}</p>
                
                {/* Key Takeaways Box */}
                <div className="bg-gradient-to-r from-agent-cyan/10 to-agent-blue/10 border border-agent-cyan/30 rounded-lg p-4 mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">🎯</span>
                    <h3 className="font-bold text-white text-lg">Key Takeaways</h3>
                  </div>
                  <ul className="space-y-2">
                    {selectedLesson.content.sections.slice(0, 3).map((section, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <span className="text-agent-cyan mt-1">✓</span>
                        <span className="text-sm">{section.title}: {section.keyPoints[0]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Progress Indicator */}
                <div className="flex items-center justify-between text-sm text-gray-400 pt-2">
                  <span>{checkedSections.size} of {selectedLesson.content.sections.length} sections completed</span>
                  <span>{Math.round(readingProgress)}% read</span>
                </div>
                
                {/* Save Progress Button - appears when lesson is complete */}
                {isLessonComplete && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-green-500/20 to-agent-cyan/20 border-2 border-green-500/50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-green-400 mb-1">🎉 Lesson Complete!</h4>
                        <p className="text-sm text-gray-300">
                          You've read all sections and answered all quiz questions. Save your progress to continue!
                        </p>
                      </div>
                      <button
                        onClick={saveLessonProgress}
                        disabled={savingProgress}
                        className={`px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
                          savingProgress
                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-green-500 to-agent-cyan text-white hover:opacity-90'
                        }`}
                      >
                        {savingProgress ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            <span>Saving...</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M7.707 10.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V6h5a2 2 0 012 2v7a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h5v5.586l-1.293-1.293zM9 4a1 1 0 012 0v2H9V4z" />
                            </svg>
                            <span>Save Progress</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
            
            {selectedLesson.content.sections.map((section, idx) => {
              const isExpanded = expandedSections.has(idx);
              
              return (
              <Card key={idx} title="">
                <div className="space-y-4">
                  {/* Section Header with Icon, Checkbox, and Collapse Button */}
                  <div className="flex items-start justify-between gap-4">
                    <button
                      onClick={() => toggleSectionExpand(idx)}
                      className="flex items-center gap-3 flex-1 text-left hover:opacity-80 transition"
                    >
                      <span className="text-3xl">{getSectionIcon(idx)}</span>
                      <h3 className="text-xl font-bold text-white">{section.title}</h3>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => toggleSectionCheck(idx)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all flex-shrink-0 ${
                        checkedSections.has(idx)
                          ? 'bg-agent-cyan text-white'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      {checkedSections.has(idx) ? (
                        <>
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm font-semibold">Done</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm">Mark as Read</span>
                        </>
                      )}
                    </button>
                  </div>
                  
                  {/* Collapsible Content */}
                  {isExpanded && (
                    <div className="space-y-4 animate-fadeIn">
                      <p className="text-gray-300 leading-relaxed whitespace-pre-line">{section.content}</p>
                  
                  <div className="bg-agent-cyan/10 border border-agent-cyan/30 rounded-lg p-4">
                    <h4 className="font-semibold text-agent-cyan mb-3 flex items-center gap-2">
                      <span>💡</span>
                      <span>Key Points:</span>
                    </h4>
                    <ul className="space-y-2">
                      {section.keyPoints.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-300">
                          <span className="text-agent-cyan mt-1 font-bold">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Mini Quiz Questions */}
                  <div className="space-y-4 mt-6">
                    <h4 className="font-semibold text-white flex items-center gap-2">
                      <span>🎯</span>
                      <span>Check Your Understanding:</span>
                    </h4>
                    {section.quiz.map((question, qIdx) => {
                      const questionKey = `${selectedLesson.id}-${idx}-${qIdx}`;
                      const isSubmitted = sectionQuizSubmitted.has(questionKey);
                      const selectedAnswer = sectionQuizAnswers[questionKey];
                      const isCorrect = selectedAnswer === question.correctAnswer;
                      
                      return (
                        <div key={qIdx} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <p className="text-white font-medium mb-3">{qIdx + 1}. {question.question}</p>
                          <div className="space-y-2">
                            {question.options.map((option, oIdx) => {
                              const isSelected = selectedAnswer === oIdx;
                              const showCorrect = isSubmitted && oIdx === question.correctAnswer;
                              const showWrong = isSubmitted && isSelected && !isCorrect;
                              
                              return (
                                <button
                                  key={oIdx}
                                  onClick={() => {
                                    if (!isSubmitted) {
                                      setSectionQuizAnswers(prev => ({ ...prev, [questionKey]: oIdx }));
                                    }
                                  }}
                                  disabled={isSubmitted}
                                  className={`w-full text-left p-3 rounded-lg transition-all ${
                                    showCorrect
                                      ? 'bg-green-500/20 border-2 border-green-500 text-green-400'
                                      : showWrong
                                      ? 'bg-red-500/20 border-2 border-red-500 text-red-400'
                                      : isSelected
                                      ? 'bg-agent-cyan/20 border-2 border-agent-cyan text-agent-cyan'
                                      : 'bg-gray-700 border-2 border-transparent text-gray-300 hover:border-gray-600'
                                  } ${
                                    isSubmitted ? 'cursor-not-allowed' : 'cursor-pointer'
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    {showCorrect && <span>✓</span>}
                                    {showWrong && <span>✗</span>}
                                    <span>{option}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          
                          {!isSubmitted && selectedAnswer !== undefined && (
                            <button
                              onClick={() => {
                                setSectionQuizSubmitted(prev => new Set([...prev, questionKey]));
                              }}
                              className="mt-3 px-4 py-2 bg-agent-cyan text-white rounded-lg hover:bg-agent-blue transition"
                            >
                              Submit Answer
                            </button>
                          )}
                          
                          {isSubmitted && (
                            <div className={`mt-3 p-3 rounded-lg ${
                              isCorrect
                                ? 'bg-green-500/10 border border-green-500/30'
                                : 'bg-red-500/10 border border-red-500/30'
                            }`}>
                              <p className={`font-semibold mb-2 ${
                                isCorrect ? 'text-green-400' : 'text-red-400'
                              }`}>
                                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                              </p>
                              <p className="text-gray-300 text-sm">{question.explanation}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                    </div>
                  )}
                </div>
              </Card>
              );
            })}
            
            <Card title="Summary">
              <p className="text-gray-300 mb-4">{selectedLesson.content.summary}</p>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-white mb-2">📚 Additional Resources:</h4>
                <ul className="space-y-2">
                  {selectedLesson.content.resources.map((resource, i) => (
                    <li key={i} className="text-sm">
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-agent-cyan hover:text-agent-blue transition-colors flex items-center gap-2 group"
                      >
                        <span>•</span>
                        <span className="group-hover:underline">{resource.name}</span>
                        <svg
                          className="w-3 h-3 opacity-70 group-hover:opacity-100"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        )}
        
        {/* Quizzes Tab */}
        {activeTab === "quizzes" && !selectedQuiz && (
          <>
            {generatingQuiz && (
              <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center">
                <p className="text-blue-400">🤖 AI is generating a new quiz for you...</p>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allQuizzes.map((quiz) => {
                const passed = isQuizPassed(quiz.id);
                const score = getQuizScore(quiz.id);
                
                return (
                  <Card key={quiz.id} title="">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg font-bold text-white">{quiz.title}</h3>
                        <div className="flex items-center gap-2">
                          <Badge variant={getDifficultyColor(quiz.difficulty)}>
                            {quiz.difficulty}
                          </Badge>
                          {passed && (
                            <Badge variant="success">
                              ✓ Passed
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <span>📝 {quiz.questions.length} questions</span>
                        <span>•</span>
                        <span className="capitalize">{quiz.category}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">
                          Passing score: <span className="font-semibold text-agent-cyan">{quiz.passingScore}%</span>
                        </span>
                        {score !== null && (
                          <span className={`font-semibold ${passed ? "text-green-400" : "text-amber-400"}`}>
                            Your score: {score}%
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          setSelectedQuiz(quiz);
                          setQuizAnswers(new Array(quiz.questions.length).fill(-1));
                          setQuizSubmitted(false);
                          setQuizResults(null);
                        }}
                        className="w-full bg-gradient-to-r from-agent-orange to-agent-cyan text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
                      >
                        {passed ? "Retake Quiz" : "Take Quiz"}
                      </button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </>
        )}
        
        {/* Quiz Detail View */}
        {activeTab === "quizzes" && selectedQuiz && !quizSubmitted && (
          <div className="space-y-6">
            <Card title="">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">{selectedQuiz.title}</h2>
                <Badge variant={getDifficultyColor(selectedQuiz.difficulty)}>
                  {selectedQuiz.difficulty}
                </Badge>
              </div>
              <p className="text-gray-400 mt-2">
                Answer all questions and submit to see your score. Passing score: {selectedQuiz.passingScore}%
              </p>
            </Card>
            
            {selectedQuiz.questions.map((question, qIdx) => (
              <Card key={question.id} title={`Question ${qIdx + 1}`}>
                <div className="space-y-4">
                  <p className="text-white font-medium">{question.question}</p>
                  <div className="space-y-2">
                    {question.options.map((option, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleQuizAnswer(qIdx, oIdx)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition ${
                          quizAnswers[qIdx] === oIdx
                            ? "border-agent-cyan bg-agent-cyan/10 text-white"
                            : "border-gray-700 bg-gray-800 text-gray-300 hover:border-agent-cyan/50"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {option}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
            
            <button
              onClick={submitQuiz}
              disabled={quizAnswers.includes(-1)}
              className="w-full bg-gradient-to-r from-agent-orange to-agent-cyan text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {quizAnswers.includes(-1) ? "Answer all questions to submit" : "Submit Quiz"}
            </button>
          </div>
        )}
        
        {/* Quiz Results View */}
        {activeTab === "quizzes" && selectedQuiz && quizSubmitted && quizResults && (
          <div className="space-y-6">
            <Card title="Quiz Results">
              <div className="text-center space-y-4">
                <div className={`text-6xl font-bold ${
                  quizResults.passed ? "text-green-400" : "text-red-400"
                }`}>
                  {quizResults.score}%
                </div>
                <div className="text-2xl font-semibold text-white">
                  {quizResults.passed ? "🎉 Passed!" : "📚 Keep Studying"}
                </div>
                <p className="text-gray-400">
                  You got {quizResults.correctAnswers} out of {quizResults.totalQuestions} questions correct
                </p>
                {!quizResults.passed && (
                  <p className="text-amber-400">
                    You need {selectedQuiz.passingScore}% to pass. Review the material and try again!
                  </p>
                )}
              </div>
            </Card>
            
            <Card title="Answer Review">
              <div className="space-y-6">
                {selectedQuiz.questions.map((question, qIdx) => {
                  const isCorrect = quizAnswers[qIdx] === question.correctAnswer;
                  return (
                    <div key={question.id} className="space-y-3">
                      <div className="flex items-start gap-2">
                        <span className={`text-2xl ${
                          isCorrect ? "text-green-400" : "text-red-400"
                        }`}>
                          {isCorrect ? "✓" : "✗"}
                        </span>
                        <div className="flex-1">
                          <p className="font-medium text-white mb-2">
                            {qIdx + 1}. {question.question}
                          </p>
                          <div className="space-y-1 text-sm">
                            <p className="text-gray-400">
                              Your answer: <span className={isCorrect ? "text-green-400" : "text-red-400"}>
                                {String.fromCharCode(65 + quizAnswers[qIdx])}. {question.options[quizAnswers[qIdx]]}
                              </span>
                            </p>
                            {!isCorrect && (
                              <p className="text-gray-400">
                                Correct answer: <span className="text-green-400">
                                  {String.fromCharCode(65 + question.correctAnswer)}. {question.options[question.correctAnswer]}
                                </span>
                              </p>
                            )}
                          </div>
                          <div className="mt-2 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                            <p className="text-sm text-blue-300">
                              💡 {question.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
            
            <button
              onClick={() => {
                setSelectedQuiz(null);
                setQuizAnswers([]);
                setQuizSubmitted(false);
                setQuizResults(null);
              }}
              className="w-full bg-gradient-to-r from-agent-blue to-agent-cyan text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Back to Quizzes
            </button>
          </div>
        )}
        
        {/* Contract Analysis Tab */}
        {activeTab === "contracts" && (
          <>
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-sm text-amber-400">
                ⚠️ <strong>Education-first, not legal advice.</strong> This tool is for learning purposes only.
                Always consult with a licensed attorney for legal matters.
              </p>
            </div>
            
            <Card title="Contract Input">
              <div className="mb-4 flex gap-4">
                <button
                  onClick={() => {
                    setUploadMethod("file");
                    setContractText("");
                  }}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                    uploadMethod === "file"
                      ? "bg-agent-cyan text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  📄 Upload Document
                </button>
                <button
                  onClick={() => {
                    setUploadMethod("text");
                    setUploadedFile(null);
                  }}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                    uploadMethod === "text"
                      ? "bg-agent-cyan text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  ✏️ Paste Text
                </button>
              </div>

              {uploadMethod === "file" ? (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-agent-cyan/50 transition">
                    <input
                      type="file"
                      accept=".pdf,.txt"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer block"
                    >
                      <div className="text-6xl mb-4">📎</div>
                      <p className="text-white font-semibold mb-2">
                        {uploadedFile ? uploadedFile.name : "Click to upload or drag and drop"}
                      </p>
                      <p className="text-sm text-gray-400">
                        PDF or TXT files (Max 10MB)
                      </p>
                    </label>
                  </div>
                  {uploadedFile && (
                    <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">📄</span>
                        <div>
                          <p className="text-white font-medium">{uploadedFile.name}</p>
                          <p className="text-sm text-gray-400">
                            {(uploadedFile.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setUploadedFile(null)}
                        className="text-red-400 hover:text-red-300 transition"
                      >
                        ✕ Remove
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <textarea
                  className="w-full h-64 p-4 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                  placeholder="Paste contract text here..."
                  value={contractText}
                  onChange={(e) => setContractText(e.target.value)}
                />
              )}
              
              <button
                onClick={analyzeContract}
                disabled={(uploadMethod === "file" && !uploadedFile) || (uploadMethod === "text" && !contractText) || loading}
                className="w-full bg-gradient-to-r from-agent-blue to-agent-cyan text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {loading ? "Analyzing..." : "Analyze Contract"}
              </button>
            </Card>

            {analysis && (
              <>
                {analysis.plainEnglish && (
                  <>
                    <h3 className="text-xl font-semibold text-white mb-4">Plain English Summary</h3>
                    <p className="text-gray-300">{analysis.plainEnglish}</p>
                  </>
                )}

                {analysis.keyClauses && analysis.keyClauses.length > 0 && (
                  <Card title="Key Clauses">
                    <div className="flex flex-wrap gap-2">
                      {analysis.keyClauses.map((clause: string, idx: number) => (
                        <Badge key={idx} variant="default">
                          {clause}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                )}

                {analysis.riskFlags && analysis.riskFlags.length > 0 && (
                  <>
                    <h3 className="text-xl font-semibold text-white mb-4">Risk Flags</h3>
                    <ul className="space-y-2">
                      {analysis.riskFlags.map((flag: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-red-400 mt-1">⚠️</span>
                          <span className="text-gray-300">{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {analysis.negotiationLevers && analysis.negotiationLevers.length > 0 && (
                  <Card title="Negotiation Levers">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {analysis.negotiationLevers.map((lever: string, idx: number) => (
                        <div key={idx} className="p-4 bg-agent-cyan/10 border border-agent-cyan/30 rounded-lg">
                          <div className="font-semibold text-agent-cyan">{lever}</div>
                          <div className="text-sm text-gray-400 mt-1">
                            Consider negotiating this term for better outcomes
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </>
            )}
          </>
        )}

        {/* Interactive Lessons Tab */}
        {activeTab === "interactive" && !selectedInteractiveLesson && (
          <>
            {aiGeneratedLessons.length > 0 && (
              <div className="mb-6 p-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      🎯 Personalized Lessons ({aiGeneratedLessons.length})
                    </h3>
                    <p className="text-sm text-gray-300">
                      These lessons were created specifically for you based on your performance and learning needs.
                    </p>
                  </div>
                  <button
                    onClick={cleanupAILessons}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    🗑️ Clear All
                  </button>
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allInteractiveLessons.map((lesson: any) => {
                const isCompleted = completedLessonIds.has(lesson.id);
                return (
                <div
                  key={lesson.id}
                  className={`bg-gradient-to-br ${
                    isCompleted
                      ? "from-green-900/20 to-gray-900/20 border-2 border-green-500/40 opacity-60"
                      : lesson.isAIGenerated
                      ? "from-yellow-900/20 to-orange-900/20 border-2 border-yellow-500/40"
                      : "from-purple-900/20 to-cyan-900/20 border-2 border-purple-500/30"
                  } rounded-lg p-6 transition-all ${
                    isCompleted ? "cursor-not-allowed" : "hover:border-opacity-70 cursor-pointer"
                  }`}
                  onClick={(e) => {
                    // Check if clicking the reset button
                    if ((e.target as HTMLElement).closest('.reset-button')) {
                      return;
                    }
                    
                    if (!isCompleted) {
                      setSelectedInteractiveLesson(lesson);
                    } else {
                      alert("✅ You've already completed this lesson!\n\nClick the 'Reset' button to redo it and trigger AI lesson generation.");
                    }
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{lesson.title}</h3>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {isCompleted && (
                          <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded border border-green-500/40">
                            ✅ Completed
                          </span>
                        )}
                        {lesson.isAIGenerated && (
                          <>
                            <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-semibold rounded border border-yellow-500/40">
                              🤖 AI-Generated
                            </span>
                            <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs font-semibold rounded border border-orange-500/40">
                              Personalized
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className={`px-3 py-1 ${
                      lesson.isAIGenerated
                        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
                        : "bg-purple-500/20 text-purple-400 border-purple-500/40"
                    } text-xs font-semibold rounded-full border`}>
                      {lesson.xpReward} XP
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4">{lesson.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                    <span>🔍 {lesson.clauses.length} Clauses</span>
                    <span>🎯 {lesson.decisionNodes.length} Decisions</span>
                  </div>
                  {isCompleted && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        resetLesson(lesson.id);
                      }}
                      className="reset-button w-full px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg transition-colors mb-4"
                    >
                      🔄 Reset Lesson
                    </button>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {(Array.isArray(lesson.masterySkills) ? lesson.masterySkills : []).map((skill: string) => (
                      <span
                        key={skill}
                        className={`px-2 py-1 ${
                          lesson.isAIGenerated
                            ? "bg-orange-500/10 text-orange-400 border-orange-500/30"
                            : "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                        } text-xs rounded border`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
            </div>
          </>
        )}

        {activeTab === "interactive" && selectedInteractiveLesson && (
          <InteractiveLessonViewer
            lesson={selectedInteractiveLesson}
            onComplete={handleCompleteInteractiveLesson}
          />
        )}

        {/* Progress Tab */}
        {activeTab === "progress" && learningProgress && (
          <LearningProgress
            xp={learningProgress.xp}
            level={learningProgress.level}
            xpToNextLevel={learningProgress.level * 500}
            masterySkills={masterySkills.map((skill) => ({
              name: skill.skillName,
              level: skill.level,
              maxLevel: skill.maxLevel,
            }))}
            badges={badges}
          />
        )}
      </div>
    </AppShell>
  );
}

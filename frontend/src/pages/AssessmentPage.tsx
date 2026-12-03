import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle2, Compass, AlertCircle, RotateCcw, PauseCircle } from 'lucide-react';
import { QUESTIONS, ASSESSMENT_SECTIONS } from '../data/assessment';
import { useAssessmentStore, useProfileStore } from '../store';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { calculateDimensionScores, computeCareerMatches } from '../lib/scoring';
import toast from 'react-hot-toast';

export default function AssessmentPage() {
  const navigate = useNavigate();
  const {
    assessment, weights, trialScores,
    setAnswer, setSection, setQuestion, completeSection,
    setComplete, setDimensionScores, setCareerMatches, saveAssessment, resetAssessment,
  } = useAssessmentStore();
  const { profile, setProfile } = useProfileStore();

  const safeSection = Math.min(Math.max(0, assessment.currentSection ?? 0), ASSESSMENT_SECTIONS.length - 1);
  const initialSectionQs = QUESTIONS.filter((q) => q.section === ASSESSMENT_SECTIONS[safeSection]?.id);
  const safeQuestion = Math.min(Math.max(0, assessment.currentQuestion ?? 0), Math.max(0, initialSectionQs.length - 1));

  const [currentSectionIdx, setCurrentSectionIdx] = useState(safeSection);
  const [currentQIdx, setCurrentQIdx] = useState(safeQuestion);
  const [showComplete, setShowComplete] = useState(false);
  const [calculating, setCalculating] = useState(false);

  const sectionQuestions = QUESTIONS.filter((q) => q.section === ASSESSMENT_SECTIONS[currentSectionIdx]?.id);
  const currentQ = sectionQuestions[currentQIdx] ?? sectionQuestions[0];
  const totalAnswered = assessment.answers.length;
  const sectionAnsweredCount = sectionQuestions.filter((sq) => assessment.answers.some((a) => a.questionId === sq.id)).length;
  const sectionPct = sectionQuestions.length > 0 ? Math.round((sectionAnsweredCount / sectionQuestions.length) * 100) : 0;

  const selectedAnswer = assessment.answers.find((a) => a.questionId === currentQ?.id);

  const handleSelectAnswer = useCallback((option: { label: string; value: number; dimensions?: any }) => {
    if (!currentQ) return;
    setAnswer(currentQ.id, option.label, option.value, currentQ.section);
  }, [currentQ, setAnswer]);

  const handleJumpSection = (secIdx: number) => {
    setCurrentSectionIdx(secIdx);
    setSection(secIdx);
    setCurrentQIdx(0);
    setQuestion(0);
  };

  const handlePause = () => {
    setSection(currentSectionIdx);
    setQuestion(currentQIdx);
    toast.success('Assessment progress saved in your browser. Resume anytime.');
    navigate('/dashboard');
  };

  const handleNext = async () => {
    if (!selectedAnswer && currentQ?.required) {
      toast.error('Please select an answer to continue');
      return;
    }

    if (currentQIdx < sectionQuestions.length - 1) {
      const nextQ = currentQIdx + 1;
      setCurrentQIdx(nextQ);
      setQuestion(nextQ);
    } else {
      completeSection(ASSESSMENT_SECTIONS[currentSectionIdx].id);
      if (currentSectionIdx < ASSESSMENT_SECTIONS.length - 1) {
        const nextSec = currentSectionIdx + 1;
        setCurrentSectionIdx(nextSec);
        setSection(nextSec);
        setCurrentQIdx(0);
        setQuestion(0);
        toast.success(`Section complete! Moving to "${ASSESSMENT_SECTIONS[nextSec].label}"`);
      } else {
        setShowComplete(true);
      }
    }
  };

  const handlePrev = () => {
    if (currentQIdx > 0) {
      const prevQ = currentQIdx - 1;
      setCurrentQIdx(prevQ);
      setQuestion(prevQ);
    } else if (currentSectionIdx > 0) {
      const prevSecIdx = currentSectionIdx - 1;
      const prevSection = ASSESSMENT_SECTIONS[prevSecIdx];
      const prevSectionQs = QUESTIONS.filter((q) => q.section === prevSection.id);
      const lastQIdx = Math.max(0, prevSectionQs.length - 1);
      setCurrentSectionIdx(prevSecIdx);
      setSection(prevSecIdx);
      setCurrentQIdx(lastQIdx);
      setQuestion(lastQIdx);
    }
  };

  const handleRetake = () => {
    resetAssessment();
    setCurrentSectionIdx(0);
    setCurrentQIdx(0);
    setShowComplete(false);
    toast.success('Assessment reset. Ready to start fresh!');
  };

  const handleCalculate = async () => {
    setCalculating(true);
    setComplete();

    // Sync Section I education & daily hours into local profile if not already explicitly set
    const i1 = assessment.answers.find((a) => a.questionId === 'I1');
    const i2 = assessment.answers.find((a) => a.questionId === 'I2');
    const i3 = assessment.answers.find((a) => a.questionId === 'I3');
    const eduMap: Record<number, string> = {
      1: 'High School / 10th-12th',
      2: 'Diploma / Vocational / ITI',
      3: "Bachelor's Degree",
      4: "Master's / Postgraduate",
    };
    const syncedProfile = {
      ...(profile ?? { userId: 'guest' }),
      educationLevel: profile?.educationLevel ?? (i2 ? eduMap[i2.value] : undefined),
      dailyLearningHours: profile?.dailyLearningHours ?? i1?.value,
      budget: profile?.budget ?? i3?.selectedOption,
    };
    setProfile(syncedProfile);

    const answersWithDims = assessment.answers.map((ans) => {
      const q = QUESTIONS.find((q) => q.id === ans.questionId);
      const opt = q?.options.find((o) => o.label === ans.selectedOption);
      return { questionId: ans.questionId, value: ans.value, dimensions: opt?.dimensions };
    });
    const scores = calculateDimensionScores(answersWithDims as any);
    const matches = computeCareerMatches(scores, syncedProfile, {
      weights,
      trialScores,
      answers: assessment.answers,
    });
    setDimensionScores(scores);
    setCareerMatches(matches);
    await saveAssessment();
    setCalculating(false);
    toast.success('Assessment complete! Generating your career profile...');
    navigate('/assessment/results');
  };

  const overallProgress = Math.min(100, Math.round((totalAnswered / QUESTIONS.length) * 100));

  // If user already completed the assessment and returns to /assessment, show summary + retake option
  if (assessment.isComplete && !showComplete) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 w-full max-w-lg p-8 text-center animate-fade-in">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Assessment Already Completed</h2>
          <p className="text-slate-600 text-sm mb-6">
            You answered {totalAnswered} of {QUESTIONS.length} questions and your career matches are saved in your browser.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" onClick={() => navigate('/assessment/results')}>
              View Career Matches
            </Button>
            <Button size="lg" variant="outline" onClick={handleRetake} icon={<RotateCcw className="w-4 h-4" />}>
              Retake Assessment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (showComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg p-8 text-center animate-fade-in">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Assessment Complete!</h2>
          <p className="text-slate-600 mb-2">You answered {totalAnswered} questions across {ASSESSMENT_SECTIONS.length} sections.</p>
          <p className="text-sm text-slate-500 mb-8">We're now calculating your career profile and matches based on your responses.</p>
          <div className="bg-slate-50 rounded-xl p-4 mb-8 text-left space-y-2">
            {ASSESSMENT_SECTIONS.map((s) => (
              <div key={s.id} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="text-slate-700">{s.label}</span>
              </div>
            ))}
          </div>
          <Button
            className="w-full"
            size="lg"
            onClick={handleCalculate}
            loading={calculating}
          >
            Generate My Career Profile
          </Button>
        </div>
      </div>
    );
  }

  if (!currentQ) return null;

  const isAptitude = currentQ.type === 'aptitude';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
                <Compass className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-slate-900 text-sm">Career Assessment</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
              <span>Section {currentSectionIdx + 1}/{ASSESSMENT_SECTIONS.length} ({sectionPct}%)</span>
              <span>Q {currentQIdx + 1}/{sectionQuestions.length}</span>
              <span className="font-semibold text-primary-600">Overall: {overallProgress}%</span>
              <Button size="sm" variant="ghost" onClick={handlePause} icon={<PauseCircle className="w-3.5 h-3.5" />}>
                Save & Pause
              </Button>
            </div>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-primary-600 rounded-full transition-all duration-500" style={{ width: `${overallProgress}%` }} />
          </div>
          {/* Interactive Section tabs */}
          <div className="flex gap-1.5 mt-3 overflow-x-auto pb-1">
            {ASSESSMENT_SECTIONS.map((s, i) => {
              const secQs = QUESTIONS.filter((q) => q.section === s.id);
              const secAns = secQs.filter((q) => assessment.answers.some((a) => a.questionId === q.id)).length;
              const secDone = secQs.length > 0 && secAns === secQs.length;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleJumpSection(i)}
                  title={`${s.label} (${secAns}/${secQs.length} answered)`}
                  className={`flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    i === currentSectionIdx
                      ? 'bg-primary-600 text-white'
                      : secDone
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : secAns > 0
                          ? 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {s.id} ({secAns}/{secQs.length})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm w-full max-w-3xl p-8 animate-slide-up">
          {/* Section label */}
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="primary">{ASSESSMENT_SECTIONS[currentSectionIdx].label}</Badge>
            {isAptitude && (
              <Badge variant="warning">
                <AlertCircle className="w-3 h-3" /> Aptitude Question
              </Badge>
            )}
          </div>

          {/* Question text */}
          <h2 className="text-xl font-bold text-slate-900 mb-8 leading-relaxed">
            {currentQ.text}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, i) => {
              const isSelected = selectedAnswer?.selectedOption === option.label;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectAnswer(option)}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 font-medium text-sm transition-all duration-150 ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50 text-primary-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      isSelected ? 'border-primary-500 bg-primary-500' : 'border-slate-300'
                    }`}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span>{option.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {isAptitude && (
            <p className="mt-4 text-xs text-slate-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Aptitude questions have correct answers that help measure your reasoning abilities.
            </p>
          )}
        </div>
      </div>

      {/* Footer nav */}
      <div className="bg-white border-t border-slate-200 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handlePrev}
            disabled={currentSectionIdx === 0 && currentQIdx === 0}
            icon={<ChevronLeft className="w-4 h-4" />}
          >
            Previous
          </Button>

          <div className="text-sm text-slate-500">
            {selectedAnswer ? (
              <span className="text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Answered
              </span>
            ) : (
              <span className="text-slate-400">Not answered yet</span>
            )}
          </div>

          <Button
            onClick={handleNext}
            iconRight={<ChevronRight className="w-4 h-4" />}
          >
            {currentQIdx === sectionQuestions.length - 1 && currentSectionIdx === ASSESSMENT_SECTIONS.length - 1
              ? 'Finish'
              : currentQIdx === sectionQuestions.length - 1
              ? 'Next Section'
              : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
}

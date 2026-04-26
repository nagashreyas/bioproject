import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUIZ_QUESTIONS } from './constants';
import { ArrowLeft, CheckCircle2, XCircle, RefreshCcw, Trophy, ChevronRight, Shuffle, BookOpen } from 'lucide-react';
import type { QuizQuestion } from './types';

interface QuizProps {
  onBack: () => void;
}

const TOPIC_META: Record<string, { label: string; description: string }> = {
  'Cell Biology': {
    label: 'Cell Biology & Biomolecules',
    description: 'Cell structure, organelles, DNA, proteins, lipids and the basics of cellular life.'
  },
  'Biotechnology': {
    label: 'Biotechnology & Applications',
    description: 'Enzymes, PCR, CRISPR, bioplastics and how biomolecules power modern biotech.'
  },
  'Human Body Systems': {
    label: 'Human Body Systems',
    description: 'Eye, heart, lungs and kidney — how the body works as an integrated system.'
  },
  'Nervous & Muscular System': {
    label: 'Nervous & Muscular System',
    description: 'Neurons, synapses, muscles, bones and how the brain controls movement.'
  },
  'Biomimetics': {
    label: 'Biomimetics & Bio-inspired Design',
    description: 'Designs inspired by nature — Velcro, lotus, gecko, kingfisher and neural networks.'
  }
};

export default function Quiz({ onBack }: QuizProps) {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const topics = useMemo(() => {
    const set = new Set<string>();
    QUIZ_QUESTIONS.forEach(q => set.add(q.category));
    return Array.from(set).sort();
  }, []);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    QUIZ_QUESTIONS.forEach(q => {
      counts[q.category] = (counts[q.category] || 0) + 1;
    });
    return counts;
  }, []);

  const questions: QuizQuestion[] = useMemo(() => {
    if (!selectedTopic) return [];
    if (selectedTopic === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter(q => q.category === selectedTopic);
  }, [selectedTopic]);

  const startTopic = (topic: string) => {
    setSelectedTopic(topic);
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === questions[currentQuestion].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(c => c + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  const backToTopics = () => {
    setSelectedTopic(null);
    resetQuiz();
  };

  // ──────────────── Topic picker ────────────────
  if (!selectedTopic) {
    return (
      <div className="min-h-screen bg-brand-bg p-6 md:p-12">
        <header className="max-w-4xl mx-auto flex items-center gap-4 mb-12">
          <button onClick={onBack} className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold">
              Practice <span className="text-brand-cyan">Quiz</span>
            </h1>
            <p className="text-white/50 text-sm mt-1">Pick a topic to test yourself on.</p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => startTopic('all')}
            className="md:col-span-2 text-left p-6 rounded-2xl glass border border-brand-cyan/40 hover:border-brand-cyan hover:bg-brand-cyan/5 transition-all flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/20 flex items-center justify-center">
                <Shuffle className="w-6 h-6 text-brand-cyan" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">Mixed · All Topics</h3>
                <p className="text-white/60 text-sm">{QUIZ_QUESTIONS.length} questions across every module.</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/40" />
          </motion.button>

          {topics.map((topic, i) => {
            const meta = TOPIC_META[topic] ?? { label: topic, description: '' };
            return (
              <motion.button
                key={topic}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * (i + 1) }}
                onClick={() => startTopic(topic)}
                className="text-left p-6 rounded-2xl glass hover:bg-white/5 transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-cyan">
                    {topicCounts[topic]} questions
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold mb-1">{meta.label}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{meta.description}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  // ──────────────── Results screen ────────────────
  if (isFinished) {
    const topicLabel = selectedTopic === 'all'
      ? 'Mixed · All Topics'
      : (TOPIC_META[selectedTopic]?.label ?? selectedTopic);

    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full glass p-12 rounded-3xl text-center"
        >
          <div className="w-24 h-24 bg-brand-cyan/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Trophy className="w-12 h-12 text-brand-cyan" />
          </div>
          <h2 className="text-4xl font-display font-bold mb-2">Quiz Complete!</h2>
          <p className="text-white/60 mb-8">{topicLabel}</p>

          <div className="text-6xl font-display font-bold text-brand-cyan mb-12">
            {score} / {questions.length}
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={resetQuiz}
              className="w-full py-4 bg-brand-cyan text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              <RefreshCcw className="w-5 h-5" />
              Try Again
            </button>
            <button
              onClick={backToTopics}
              className="w-full py-4 glass text-white font-bold rounded-xl hover:bg-white/10 transition-colors"
            >
              Choose Another Topic
            </button>
            <button
              onClick={onBack}
              className="w-full py-3 text-white/50 hover:text-white text-sm transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ──────────────── Active question ────────────────
  const question = questions[currentQuestion];
  const topicLabel = selectedTopic === 'all'
    ? 'Mixed · All Topics'
    : (TOPIC_META[selectedTopic]?.label ?? selectedTopic);

  return (
    <div className="min-h-screen bg-brand-bg p-6 md:p-12 flex flex-col items-center">
      <header className="w-full max-w-3xl flex justify-between items-center mb-8">
        <button onClick={backToTopics} className="p-2 glass rounded-lg hover:bg-white/10 transition-colors" title="Back to topics">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="text-right">
          <div className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest">{topicLabel}</div>
          <div className="text-sm font-bold text-white/40 uppercase tracking-widest">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>
      </header>

      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full mb-12 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            className="h-full bg-brand-cyan"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-display font-bold leading-tight">{question.question}</h2>

            <div className="grid grid-cols-1 gap-4">
              {question.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === question.correctAnswer;
                const showResult = isAnswered;

                let stateClasses = "glass hover:bg-white/5";
                if (showResult) {
                  if (isCorrect) stateClasses = "bg-green-500/20 border-green-500/50 text-green-400";
                  else if (isSelected) stateClasses = "bg-red-500/20 border-red-500/50 text-red-400";
                  else stateClasses = "opacity-40 glass";
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(idx)}
                    className={`w-full p-6 rounded-2xl text-left transition-all flex items-center justify-between border ${stateClasses}`}
                  >
                    <span className="text-lg font-medium">{option}</span>
                    {showResult && isCorrect && <CheckCircle2 className="w-6 h-6" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="w-6 h-6" />}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 glass rounded-2xl border-l-4 border-brand-cyan"
              >
                <p className="text-white/70 italic leading-relaxed">
                  <span className="font-bold text-brand-cyan not-italic mr-2">Explanation:</span>
                  {question.explanation}
                </p>
                <button
                  onClick={handleNext}
                  className="mt-6 px-8 py-3 bg-white text-black font-bold rounded-xl hover:scale-105 transition-transform"
                >
                  {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

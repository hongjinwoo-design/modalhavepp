
import React, { useState } from 'react';
import { quizQuestions } from '../data';
import QuizResult from './QuizResult';
import { AlertTriangle, CheckCircle, Lightbulb, ChevronRight, ChevronLeft } from './icons';

interface InteractiveQuizProps {
  onRestart: () => void;
  onGoToComposition: () => void;
}

const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({ onRestart, onGoToComposition }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  
  const currentQuestion = quizQuestions[currentQIndex];

  const handleNext = () => {
    if (!showResult) return;
    setCurrentQIndex(prev => prev + 1);
    setSelectedOption(null);
    setShowResult(false);
  };
    
  const handleSubmit = () => {
    if (selectedOption === null) return;
    setShowResult(true);
    
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleRestartQuiz = () => {
      setCurrentQIndex(0);
      setScore(0);
      setSelectedOption(null);
      setShowResult(false);
  }

  const getOptionClassName = (option: string) => {
    const baseClasses = 'w-full text-left p-3 rounded-lg border-2 transition duration-200 flex items-center text-base';
    if (showResult) {
      if (option === currentQuestion.correctAnswer) return `${baseClasses} bg-green-100 border-green-500 text-green-800 font-bold`;
      if (option === selectedOption) return `${baseClasses} bg-red-100 border-red-500 text-red-800 line-through opacity-70`;
      return `${baseClasses} bg-gray-50 border-gray-200 text-gray-700 opacity-60`;
    } else {
      if (option === selectedOption) return `${baseClasses} bg-indigo-100 border-indigo-500 text-indigo-700 font-semibold shadow-md`;
      return `${baseClasses} bg-white border-gray-300 text-gray-700 hover:bg-indigo-50 hover:border-indigo-400`;
    }
  };

  if (currentQIndex >= quizQuestions.length) {
    return <QuizResult score={score} total={quizQuestions.length} onRestartQuiz={handleRestartQuiz} onRestartConcept={onRestart} onGoToComposition={onGoToComposition} />;
  }

  const progressPercentage = ((currentQIndex) / quizQuestions.length) * 100;

  return (
    <div className="p-6 bg-white rounded-xl shadow-2xl animate-fade-in-up">
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
        <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
      </div>
      <div className="mb-6 flex justify-between items-center border-b pb-3">
        <h2 className="text-2xl font-bold text-gray-800">2단계: 확인 문제 ({currentQIndex + 1}/{quizQuestions.length})</h2>
        <button onClick={onRestart} className="text-sm text-indigo-600 hover:text-indigo-800 transition flex items-center">
          <ChevronLeft className="w-4 h-4 mr-1"/> 개념으로 돌아가기
        </button>
      </div>
      <div className="p-5 bg-indigo-50 rounded-lg border-l-4 border-indigo-400 mb-6">
        <div className="text-sm font-semibold text-indigo-600 mb-2">{currentQuestion.type}</div>
        <p className="text-xl font-medium text-gray-800 whitespace-pre-wrap leading-relaxed">{currentQuestion.question}</p>
      </div>
      <div className="space-y-3 mb-6">
        {currentQuestion.options.map((option, index) => (
          <button key={index} onClick={() => !showResult && setSelectedOption(option)} disabled={showResult} className={getOptionClassName(option)}>
            {showResult && option === currentQuestion.correctAnswer && <CheckCircle className="w-5 h-5 mr-2 text-green-600" />}
            {option}
          </button>
        ))}
      </div>
      <div className="mt-6 min-h-[140px]">
        {showResult ? (
          <div className={`p-4 rounded-lg shadow-inner animate-fade-in ${selectedOption === currentQuestion.correctAnswer ? 'bg-green-50 border border-green-300' : 'bg-red-50 border border-red-300'}`}>
            <div className="flex items-center font-bold mb-2">
              {selectedOption === currentQuestion.correctAnswer ? (<><CheckCircle className="w-5 h-5 mr-2 text-green-600" /><span className="text-green-800">정답입니다!</span></>) : (<><AlertTriangle className="w-5 h-5 mr-2 text-red-600" /><span className="text-red-800">아쉽습니다.</span></>)}
            </div>
            <div className="text-sm text-gray-800 border-t pt-2 mt-2 border-gray-200">
              <p className="font-semibold mb-1 text-indigo-700 flex items-center"><Lightbulb className="w-4 h-4 mr-2"/> 해설:</p>
              <p className="text-gray-700">{currentQuestion.explanation}</p>
            </div>
          </div>
        ) : null}
        <div className="flex justify-between items-center mt-4">
            <button onClick={() => setCurrentQIndex(prev => prev -1)} disabled={currentQIndex === 0} className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 disabled:opacity-50 transition flex items-center"><ChevronLeft className="w-4 h-4 mr-1" /> 이전</button>
            {!showResult ? (<button onClick={handleSubmit} disabled={selectedOption === null} className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-105">정답 제출</button>) : (<button onClick={handleNext} className="flex items-center px-6 py-2 bg-green-600 text-white font-semibold rounded-full shadow-md hover:bg-green-700 transition transform hover:scale-105">{currentQIndex === quizQuestions.length - 1 ? '결과 보기' : '다음 문제'}<ChevronRight className="w-5 h-5 ml-2" /></button>)}
        </div>
      </div>
    </div>
  );
};

export default InteractiveQuiz;


import React, { useState } from 'react';
import ConceptExplanation from './components/ConceptExplanation';
import InteractiveQuiz from './components/InteractiveQuiz';
import CompositionPractice from './components/CompositionPractice';
import { BookOpen } from './components/icons';

const App: React.FC = () => {
  const [step, setStep] = useState(1); // 1: 개념, 2: 퀴즈, 3: 영작

  const animationStyle = `
    @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fade-in { animation: fade-in 0.5s ease-in-out; }
    .animate-fade-in-up { animation: fade-in-up 0.5s ease-in-out; }
  `;

  const renderStep = () => {
      switch (step) {
          case 1:
              return <ConceptExplanation onNext={() => setStep(2)} />;
          case 2:
              return <InteractiveQuiz onRestart={() => setStep(1)} onGoToComposition={() => setStep(3)} />;
          case 3:
              return <CompositionPractice onRestart={() => setStep(1)} />;
          default:
              return <ConceptExplanation onNext={() => setStep(2)} />;
      }
  };

  return (
    <>
      <style>{animationStyle}</style>
      <div className="min-h-screen p-4 sm:p-8 font-sans">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-800 mb-2 flex items-center justify-center">
              <BookOpen className="w-8 h-8 mr-3 text-indigo-500"/>
              조동사 + have + p.p 학습 마스터
            </h1>
            <p className="text-lg text-gray-600">
              과거 사실에 대한 추측, 확신, 후회 표현 익히기
            </p>
          </header>

          <main>
            {renderStep()}
          </main>

          <footer className="text-center mt-12 p-4 text-gray-500 text-sm border-t">
            <p>이 구조는 시제(Tense)와 조동사(Modal)의 의미가 합쳐진 복합적인 내용이니, 예문을 통해 자주 연습하는 것이 중요합니다!</p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default App;

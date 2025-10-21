
import React from 'react';
import UsageTable from './UsageTable';
import { usageData } from '../data';
import { ChevronRight } from './icons';

interface ConceptExplanationProps {
  onNext: () => void;
}

const ConceptExplanation: React.FC<ConceptExplanationProps> = ({ onNext }) => (
  <div className="animate-fade-in">
    <section className="bg-indigo-50 p-6 rounded-xl border border-indigo-200 mb-10">
      <h2 className="text-2xl font-bold mb-4 text-indigo-800">1단계: 기본 개념 및 용법 (핵심 정리)</h2>
      <p className="text-gray-700 leading-relaxed">
        안녕하세요! 오늘은 영어에서 <span className="font-semibold text-indigo-600">과거의 일</span>에 대해 말할 때 사용하는 아주 중요한 문법 구조인 
        <span className="font-bold text-indigo-700"> '조동사 + have + 과거분사(p.p)'</span>에 대해 배워볼 거예요. 
        이 구조는 단순 과거형과는 다르게, <span className="font-semibold text-indigo-600">과거 사실에 대한 화자의 생각(추측, 확신, 후회 등)</span>을 나타낼 때 사용됩니다.
      </p>
    </section>

    <section className="mb-12">
      <UsageTable 
        title="A. 과거 사실에 대한 추측 및 확신 (Must, Cannot, May/Might/Could)" 
        data={usageData.conjecture} 
      />
      
      <UsageTable 
        title="B. 과거 사실에 대한 후회 및 아쉬움 (Should, Could)" 
        data={usageData.regret} 
      />
    </section>

    <div className="text-center mt-10">
      <button
        onClick={onNext}
        className="flex items-center mx-auto px-8 py-3 bg-indigo-600 text-white font-semibold text-lg rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300 ease-in-out transform hover:scale-105"
      >
        확인 문제 풀기 시작 (2단계)
        <ChevronRight className="w-5 h-5 ml-2" />
      </button>
    </div>
  </div>
);

export default ConceptExplanation;

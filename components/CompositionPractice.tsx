
import React, { useState } from 'react';
import { compositionQuestions } from '../data';
import { Edit, Lightbulb } from './icons';

interface CompositionPracticeProps {
    onRestart: () => void;
}

const CompositionPractice: React.FC<CompositionPracticeProps> = ({ onRestart }) => {
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});

    const handleAnswerChange = (id: number, value: string) => {
        setAnswers(prev => ({ ...prev, [id]: value }));
    };

    const toggleShowAnswer = (id: number) => {
        setShowAnswers(prev => ({ ...prev, [id]: !prev[id] }));
    };
    
    return (
        <div className="p-6 bg-white rounded-xl shadow-2xl animate-fade-in-up">
            <div className="mb-6 flex justify-between items-center border-b pb-3">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <Edit className="w-6 h-6 mr-2 text-indigo-500" /> 3단계: 영작 연습
                </h2>
            </div>
            <p className="text-gray-600 mb-6">주어진 한국어 문장과 핵심 단어를 사용하여 '조동사 + have + p.p.' 구조로 영어 문장을 만들어보세요.</p>
            
            <div className="space-y-6">
                {compositionQuestions.map((q, index) => (
                    <div key={q.id} className="p-4 border rounded-lg bg-gray-50">
                        <p className="font-semibold text-gray-800 mb-2">Q{index + 1}. {q.korean}</p>
                        <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 rounded-md flex items-center text-sm">
                            <Lightbulb className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
                            <span className="text-gray-600">핵심 단어: </span>
                            <span className="ml-2 font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{q.keywords.join(', ')}</span>
                        </div>
                        <textarea
                            value={answers[q.id] || ''}
                            onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
                            rows={2}
                            placeholder="여기에 영어 문장을 입력하세요..."
                        />
                        <div className="text-right mt-2">
                            <button
                                onClick={() => toggleShowAnswer(q.id)}
                                className="px-4 py-1.5 bg-indigo-500 text-white text-sm font-semibold rounded-md hover:bg-indigo-600 transition"
                            >
                                {showAnswers[q.id] ? '정답 숨기기' : '정답 확인'}
                            </button>
                        </div>
                        {showAnswers[q.id] && (
                            <div className="mt-3 p-3 bg-green-50 border-l-4 border-green-400 text-green-800 rounded-r-lg animate-fade-in">
                                <p><span className="font-bold">정답:</span> {q.english}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="text-center mt-10">
                <button
                    onClick={onRestart}
                    className="px-8 py-3 bg-gray-700 text-white font-semibold text-lg rounded-full shadow-lg hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300 transition"
                >
                    처음으로 돌아가기
                </button>
            </div>
        </div>
    );
};

export default CompositionPractice;

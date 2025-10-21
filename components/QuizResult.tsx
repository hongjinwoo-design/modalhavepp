
import React from 'react';
import { Award } from './icons';

interface QuizResultProps {
  score: number;
  total: number;
  onRestartQuiz: () => void;
  onRestartConcept: () => void;
  onGoToComposition: () => void;
}

const QuizResult: React.FC<QuizResultProps> = ({ score, total, onRestartQuiz, onRestartConcept, onGoToComposition }) => {
    const percentage = Math.round((score / total) * 100);
    const resultMessage = percentage >= 80 ? "훌륭해요! 완벽하게 이해했네요." : percentage >= 50 ? "좋아요! 조금만 더 복습해볼까요?" : "개념을 다시 한번 살펴보는 게 좋겠어요!";

    return (
        <div className="text-center p-8 sm:p-10 bg-white rounded-xl shadow-2xl animate-fade-in-up">
            <Award className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
            <h2 className="text-3xl font-bold text-indigo-600 mb-2">🎉 퀴즈 완료!</h2>
            <p className="text-lg text-gray-600 mb-4">{resultMessage}</p>
            <p className="text-4xl font-extrabold text-green-600 mb-6">
                {score} / {total}
                <span className="text-2xl text-gray-500 ml-2">({percentage}%)</span>
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
                 <button
                    onClick={onGoToComposition}
                    className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition order-1 sm:order-1"
                >
                    영작 연습하기 (3단계)
                </button>
                <button
                    onClick={onRestartQuiz}
                    className="w-full sm:w-auto px-6 py-3 bg-indigo-500 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-600 transition order-2 sm:order-2"
                >
                    퀴즈 다시 풀기
                </button>
                <button
                    onClick={onRestartConcept}
                    className="w-full sm:w-auto px-6 py-3 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 transition order-3 sm:order-3"
                >
                    개념으로 돌아가기
                </button>
            </div>
        </div>
    );
};

export default QuizResult;

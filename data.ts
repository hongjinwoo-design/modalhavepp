
import type { UsageItem, QuizQuestion, CompositionQuestion } from './types';

export const usageData: { conjecture: UsageItem[]; regret: UsageItem[] } = {
  conjecture: [
    { modal: 'must have p.p', meaning: '…했음에 틀림없다 (강한 확신)', description: '과거 사실에 대해 거의 100% 확신할 때 사용합니다.', example: 'She must have forgotten her phone. (그녀는 휴대폰을 잊었음에 틀림없다.)' },
    { modal: 'cannot have p.p', meaning: '…했을 리가 없다 (강한 부정적 확신)', description: '과거 사실에 대해 그럴 가능성이 0%라고 확신할 때 사용합니다.', example: 'He cannot have finished the project in an hour. (그가 한 시간 만에 끝냈을 리가 없다.)' },
    { modal: 'may have p.p', meaning: '…했을지도 모른다 (약한 추측)', description: '과거 사실에 대해 50% 정도의 가능성으로 추측할 때 사용합니다.', example: 'They may have gone to the library. (그들은 도서관에 갔을지도 모른다.)' },
    { modal: 'might have p.p', meaning: '…했을지도 모른다 (가장 약한 추측)', description: 'may보다 더 약한 가능성으로 추측할 때 사용합니다.', example: 'She might have seen the message. (그녀가 그 메시지를 봤을 수도 있다.)' },
    { modal: 'could have p.p', meaning: '…했을 수도 있다 (가능성)', description: '과거 사실에 대한 가능성을 나타내는 약한 추측으로, may/might와 유사하게 쓰입니다.', example: 'It could have been a mistake. (그건 실수였을 수도 있다.)' },
  ],
  regret: [
    { modal: 'should have p.p', meaning: '…했어야 했는데 (후회/유감)', description: '과거에 실제로 하지 않은 일에 대해 후회나 아쉬움을 나타냅니다.', example: 'I should have saved more money. (나는 돈을 더 저금했어야 했다.)' },
    { modal: 'could have p.p', meaning: '…할 수도 있었는데 (미실현)', description: '과거에 할 수 있었지만 실제로는 하지 않은 일에 대한 아쉬움을 나타냅니다.', example: 'You could have passed the exam if you had studied harder. (공부를 더 열심히 했다면 시험에 통과할 수도 있었을 텐데.)' }
  ]
};

export const quizQuestions: QuizQuestion[] = [
  { 
    id: 1,
    type: '조동사 선택',
    question: 'Q1. 그는 어제 아팠음에 틀림없다. (He (___) have been sick yesterday.)',
    options: ['must', 'should', 'might'],
    correctAnswer: 'must',
    explanation: '강한 긍정적 확신(…했음에 틀림없다)이므로 must가 적절합니다.'
  },
  { 
    id: 2,
    type: '조동사 선택',
    question: 'Q2. 나는 너에게 사실을 말했어야 했는데 (후회). (I (___) have told you the truth.)',
    options: ['must', 'should', 'cannot'],
    correctAnswer: 'should',
    explanation: '후회(…했어야 했는데)이므로 should가 적절합니다.'
  },
  { 
    id: 3,
    type: '조동사 선택',
    question: 'Q3. 그녀가 그 소식을 들었을 리가 없다. (She (___) have heard the news.)',
    options: ['must', 'should', 'cannot'],
    correctAnswer: 'cannot',
    explanation: '강한 부정적 확신(…했을 리가 없다)이므로 cannot이 적절합니다.'
  },
  { 
    id: 4,
    type: '문맥 추론',
    question: 'Q4. The street is wet. It (___) have rained heavily last night. (도로가 젖어있다. 밤에 비가 많이 왔음에 틀림없다.)',
    options: ['may', 'must', 'should'],
    correctAnswer: 'must',
    explanation: '도로가 젖은 것을 보고 비가 왔음을 강하게 확신하므로 must가 적절합니다.'
  },
  { 
    id: 5,
    type: '문맥 추론',
    question: 'Q5. My key is gone. I (___) have left it in the taxi. (내 열쇠가 없어졌다. 택시에 두고 왔을지도 모른다.)',
    options: ['must', 'should', 'may/might/could'],
    correctAnswer: 'may/might/could',
    explanation: '열쇠가 없어졌고 택시에 두고 왔을 가능성이 있으므로 약한 추측인 may, might, could가 적절합니다.'
  },
  { 
    id: 6,
    type: '의미 파악',
    question: 'Q6. "You should have been more careful with your wallet." 이 문장의 의미로 가장 적절한 것은?',
    options: [
      'A. 너는 지갑을 더 조심했어야 했어. (하지만 그러지 못했어.)',
      'B. 너는 지갑을 더 조심했음에 틀림없어. (강한 확신)',
      'C. 너는 지갑을 더 조심할 수도 있었을 거야. (약한 추측)'
    ],
    correctAnswer: 'A. 너는 지갑을 더 조심했어야 했어. (하지만 그러지 못했어.)',
    explanation: 'should have p.p는 과거에 하지 않은 일에 대한 후회나 비난을 나타냅니다.'
  },
];

export const compositionQuestions: CompositionQuestion[] = [
    { id: 1, korean: '그는 그 약속을 잊어버렸을지도 모른다.', english: 'He may/might/could have forgotten the appointment.', keywords: ['forget', 'appointment'] },
    { id: 2, korean: '우리는 다른 길로 갔어야 했다.', english: 'We should have taken a different route.', keywords: ['take', 'route'] },
    { id: 3, korean: '그녀가 혼자서 그걸 끝냈을 리가 없다.', english: 'She cannot have finished it by herself.', keywords: ['finish', 'by herself'] },
    { id: 4, korean: '네가 더 일찍 왔다면, 기차를 탈 수도 있었을 텐데.', english: 'If you had come earlier, you could have caught the train.', keywords: ['earlier', 'catch'] },
];

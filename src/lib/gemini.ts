// const GEMINI_API_KEY = 'YOUR_API_KEY_HERE'; // 하드코딩 시 여기에 입력
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;

export interface SubTask {
  task: string;
  category: string;
}

const MOCK_SUBTASKS: SubTask[] = [
  { task: '프로젝트 요구사항 정의 및 일정 짜기', category: '기획' },
  { task: '핵심 기능 컴포넌트 마크업 개발', category: '개발' },
  { task: 'UI 디자인 다듬기 및 스타일링', category: '디자인' },
  { task: '최종 결과물 작동 테스트 및 버그 수정', category: 'QA' },
];

export async function splitTaskWithAI(mainTask: string): Promise<SubTask[]> {
  try {
    if (!GEMINI_API_KEY) throw new Error('API 키 없음');

    const prompt = `사용자가 입력한 할 일을 실행 가능한 3~4개의 구체적인 하위 작업(sub-tasks)으로 쪼개고 적절한 카테고리를 지정해줘. 다른 설명이나 마크다운(\`\`\`json 같은 문자)은 절대 하지 말고 오직 pure JSON 배열 형식으로만 응답해줘.
형식: [{"task": "하위작업내용", "category": "카테고리"}]
사용자 입력: ${mainTask}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7 },
        }),
      }
    );

    if (!res.ok) {
      const err = await res.json().catch(() => ({})) as { error?: { message?: string } };
      throw new Error(err.error?.message ?? `HTTP ${res.status}`);
    }

    const json = await res.json() as {
      candidates: { content: { parts: { text: string }[] } }[];
    };
    const text = json.candidates[0].content.parts[0].text.trim();
    const cleaned = text.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/, '').trim();
    return JSON.parse(cleaned) as SubTask[];
  } catch {
    return MOCK_SUBTASKS;
  }
}

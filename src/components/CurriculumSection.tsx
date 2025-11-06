'use client';

export default function CurriculumSection() {
  return (
    <section id="curriculum-section" className="py-16 bg-blueSecondary text-blueSecondary-foreground">
      <div className="container mx-auto px-5 md:px-8 text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          커리큘럼
        </h2>
        <p className="text-lg leading-relaxed max-w-3xl mx-auto">
          저희 학원의 체계적인 커리큘럼은 모든 레벨의 학생들이 영어를 마스터할 수 있도록 돕습니다. 
          기초 문법부터 고급 회화까지, 맞춤형 학습 경로를 통해 여러분의 목표 달성을 지원합니다.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
            <h3 className="text-2xl font-semibold mb-3">Basic English</h3>
            <p>초보자를 위한 핵심 문법과 발음 교정.</p>
          </div>
          <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
            <h3 className="text-2xl font-semibold mb-3">Intermediate English</h3>
            <p>일상 회화와 기본적인 작문 능력 향상.</p>
          </div>
          <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
            <h3 className="text-2xl font-semibold mb-3">Advanced English</h3>
            <p>비즈니스 영어, 토론 및 프레젠테이션.</p>
          </div>
          <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
            <h3 className="text-2xl font-semibold mb-3">TOEFL / IELTS Prep</h3>
            <p>시험 유형 분석 및 고득점 전략.</p>
          </div>
          <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
            <h3 className="text-2xl font-semibold mb-3">Conversation Class</h3>
            <p>원어민 강사와 함께하는 실전 회화 연습.</p>
          </div>
          <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
            <h3 className="text-2xl font-semibold mb-3">Business English</h3>
            <p>글로벌 비즈니스 환경을 위한 영어 능력 강화.</p>
          </div>
        </div>
      </div>
    </section>
  );
}


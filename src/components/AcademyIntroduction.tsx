'use client';

import Image from 'next/image';

export default function AcademyIntroduction() {
  return (
    <section className="py-16 bg-blueSecondary text-blueSecondary-foreground" id="academy-introduction">
      <div className="container mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <Image
            src="https://picsum.photos/600/400?random=1"
            alt="Academy Interior"
            width={600}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 space-y-5 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold">
            저희 학원을 소개합니다
          </h2>
          <p className="text-lg leading-relaxed">
            저희 학원은 20년 이상의 전통을 자랑하며, 수많은 학생들을 성공으로 이끌었습니다. 
            최고의 강사진과 체계적인 커리큘럼으로 여러분의 잠재력을 최대한 끌어올립니다. 
            쾌적한 학습 환경에서 영어를 즐겁게 배우고, 글로벌 인재로 성장하세요.
          </p>
          <p className="text-lg leading-relaxed">
            소규모 그룹 수업과 1:1 멘토링을 통해 개인별 맞춤 학습을 제공하며, 
            정기적인 레벨 테스트와 상담으로 꾸준한 학습 관리를 약속드립니다.
          </p>
        </div>
      </div>
    </section>
  );
}

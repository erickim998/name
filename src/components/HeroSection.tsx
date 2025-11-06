'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-center bg-blue-700 text-bluePrimary-foreground overflow-hidden">
      <Image
        src="https://picsum.photos/1200/600"
        alt="Academy building"
        layout="fill"
        objectFit="cover"
        className="opacity-50"
      />
      <div className="relative z-10 p-5 md:p-8 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter !leading-tight">
          영어를 쉽고 재미있게 배우는 곳
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          저희 학원은 여러분의 영어 실력 향상을 위해 최고의 교육 환경과 맞춤형 커리큘럼을 제공합니다.
        </p>
        <Button asChild className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-8 py-3 text-lg">
          <a href="/about-us">학원 소개 자세히 보기</a>
        </Button>
      </div>
    </section>
  );
}

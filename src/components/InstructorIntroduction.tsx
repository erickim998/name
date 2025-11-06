'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const instructors = [
  {
    name: '김민준',
    title: '원장 / TOEFL 전문',
    description: '20년 경력의 TOEFL 전문 강사로, 수많은 학생들을 명문대에 합격시켰습니다.',
    image: 'https://picsum.photos/200/200?random=2',
  },
  {
    name: '이서연',
    title: '수석 강사 / IELTS & 회화 전문',
    description: '원어민 수준의 유창한 영어 실력과 친화력으로 학생들에게 인기가 많습니다.',
    image: 'https://picsum.photos/200/200?random=3',
  },
  {
    name: '박지훈',
    title: '강사 / Grammar & Writing 전문',
    description: '복잡한 문법을 쉽고 명확하게 설명하여 학생들의 작문 실력 향상에 기여합니다.',
    image: 'https://picsum.photos/200/200?random=4',
  },
];

export default function InstructorIntroduction() {
  return (
    <section className="py-16 bg-bluePrimary text-bluePrimary-foreground" id="instructor-introduction">
      <div className="container mx-auto px-5 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          최고의 강사진을 소개합니다
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <Card key={index} className="bg-blue-800 text-white border-blue-700">
              <CardHeader>
                <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden mb-4">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <CardTitle className="text-2xl font-semibold">
                  {instructor.name}
                </CardTitle>
                <p className="text-blue-200 text-lg">{instructor.title}</p>
              </CardHeader>
              <CardContent>
                <p className="text-blue-100">{instructor.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

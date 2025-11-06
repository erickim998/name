'use client';

import React from 'react';
import Image from 'next/image';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-bluePrimary text-bluePrimary-foreground py-16">
      <div className="container mx-auto px-5 md:px-8 space-y-12">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          학원 소개
        </h1>

        {/* Awards History Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold text-center">수상이력</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white text-center">
              <h3 className="text-2xl font-bold mb-2">2023년 베스트 교육기관 선정</h3>
              <p>한국 교육협회 주최</p>
            </div>
            <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white text-center">
              <h3 className="text-2xl font-bold mb-2">2022년 학생 만족도 1위</h3>
              <p>온라인 교육 플랫폼 평가</p>
            </div>
            <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white text-center">
              <h3 className="text-2xl font-bold mb-2">영어 경시대회 다수 입상</h3>
              <p>매년 학생들의 우수한 성적</p>
            </div>
          </div>
        </section>

        {/* Student Count Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold text-center">학원생 현황</h2>
          <div className="flex flex-col md:flex-row items-center justify-around bg-blue-700 p-8 rounded-lg shadow-lg text-white">
            <div className="text-center space-y-2 mb-6 md:mb-0">
              <p className="text-5xl font-bold">1,500+</p>
              <p className="text-xl">누적 수강생</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-5xl font-bold">90%</p>
              <p className="text-xl">수강 연장률</p>
            </div>
          </div>
        </section>

        {/* Admission Results Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold text-center">입시 결과</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-2">명문대 합격</h3>
              <ul className="list-disc list-inside text-lg space-y-1">
                <li>서울대학교 5명</li>
                <li>고려대학교 7명</li>
                <li>연세대학교 6명</li>
              </ul>
            </div>
            <div className="bg-blue-700 p-6 rounded-lg shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-2">해외 유학</h3>
              <ul className="list-disc list-inside text-lg space-y-1">
                <li>하버드 대학교 1명</li>
                <li>옥스퍼드 대학교 2명</li>
                <li>MIT 1명</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}




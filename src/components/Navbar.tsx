'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="#" className="text-2xl font-bold">
          English Academy
        </Link>
        <ul className="flex space-x-6">
          <li>
            <Link href="#academy-introduction" className="hover:text-blue-200">
              학원 소개
            </Link>
          </li>
          <li>
            <Link href="#instructor-introduction" className="hover:text-blue-200">
              강사 소개
            </Link>
          </li>
          <li>
            <Link href="#curriculum-section" className="hover:text-blue-200">
              커리큘럼
            </Link>
          </li>
          <li>
            <Link href="#location-section" className="hover:text-blue-200">
              오시는 길
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

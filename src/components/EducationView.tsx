import React from 'react';
import { ArrowRight, GraduationCap, PlayCircle } from 'lucide-react';
import { CHANNELS } from '../data/constants';

export const EducationView: React.FC = () => (
  <div className="bg-[#FAF8F5] text-[#1E4334]">
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-10">
      <div className="space-y-4">
        <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#50B43C] text-white text-xs font-bold">
          <GraduationCap className="w-3.5 h-3.5" /><span>SAFEGARDEN EDUCATION</span>
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">식물보호 교육</h1>
        <p className="text-base sm:text-lg text-[#1E4334]/80 leading-relaxed max-w-2xl">
          식물보호 자격증 전 범위를 번호 순서대로 듣고 외우는 시리즈입니다.
          병리학부터 해충학·농약학·잡초방제학·재배학원론까지 이어집니다.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#1E4334]/10 shadow-sm overflow-hidden">
        <div className="aspect-video w-full bg-black">
          <iframe
            title="세이프가든 식물병리학 재생목록"
            src="https://www.youtube.com/embed/videoseries?list=PLXUP5Qde6asQ"
            className="w-full h-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="p-6 sm:p-8 space-y-3">
          <h2 className="inline-flex items-center space-x-2 text-xl font-bold">
            <PlayCircle className="w-5 h-5 text-[#FF6E5A]" /><span>세이프가든 식물병리학</span>
          </h2>
          <p className="text-sm sm:text-base text-[#1E4334]/75 leading-relaxed">
            질문이 나오고 잠시 뒤 정답이 이어집니다. 반복해서 시청하시면 암기가 됩니다.
          </p>
          <a href={CHANNELS.pathologyPlaylist} target="_blank" rel="noreferrer" className="inline-flex items-center space-x-2 text-sm font-bold underline underline-offset-4 hover:text-[#50B43C]">
            <span>유튜브에서 재생목록 열기</span><ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-sm font-semibold">
        <a href={CHANNELS.youtube} target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-lg bg-[#1E4334] text-[#FAF8F5] hover:bg-[#255240]">유튜브 @safegardennews</a>
        <a href={CHANNELS.instagram} target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-lg bg-white border border-[#1E4334]/20 hover:border-[#1E4334]">인스타그램 @safegarden.news</a>
        <a href={CHANNELS.threads} target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-lg bg-white border border-[#1E4334]/20 hover:border-[#1E4334]">스레드 @safegarden.news</a>
      </div>
    </section>
  </div>
);

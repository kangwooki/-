import React from 'react';
import { ArrowRight, Newspaper } from 'lucide-react';
import { CHANNELS, NEWS_ARTICLES } from '../data/constants';

export const NewsView: React.FC = () => (
  <div className="bg-[#FAF8F5] text-[#1E4334]">
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-10">
      <div className="space-y-4">
        <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#50B43C] text-white text-xs font-bold">
          <Newspaper className="w-3.5 h-3.5" /><span>SAFEGARDEN NEWS</span>
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">식물자산 뉴스</h1>
        <p className="text-base sm:text-lg text-[#1E4334]/80 leading-relaxed max-w-2xl">
          국내외 식물 병해충과 기후 소식을 기준일·출처와 함께 기록합니다.
          매주 월요일 한 주 정리 영상은 유튜브에서 보실 수 있습니다.
        </p>
        <a href={CHANNELS.newsPlaylist} target="_blank" rel="noreferrer" className="inline-flex items-center space-x-2 text-sm font-bold underline underline-offset-4 hover:text-[#50B43C]">
          <span>유튜브 세이프가든 뉴스 재생목록</span><ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#1E4334]/10 bg-white shadow-sm">
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <thead>
            <tr className="bg-[#1E4334] text-white text-xs sm:text-sm">
              <th className="px-4 sm:px-6 py-3.5 font-bold whitespace-nowrap">날짜</th>
              <th className="px-4 sm:px-6 py-3.5 font-bold whitespace-nowrap">분류</th>
              <th className="px-4 sm:px-6 py-3.5 font-bold">제목</th>
            </tr>
          </thead>
          <tbody>
            {NEWS_ARTICLES.map((a) => (
              <tr key={a.href} className="border-t border-[#1E4334]/10 hover:bg-[#F2F8EE] transition-colors">
                <td className="px-4 sm:px-6 py-4 text-[#1E4334]/60 text-xs sm:text-sm whitespace-nowrap align-top">{a.date}</td>
                <td className="px-4 sm:px-6 py-4 align-top">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#50B43C] text-white text-xs font-bold whitespace-nowrap">{a.badge}</span>
                </td>
                <td className="px-4 sm:px-6 py-4 align-top">
                  <a href={a.href} className="font-bold leading-snug hover:text-[#FF6E5A] hover:underline underline-offset-4">{a.title}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[#1E4334]/60 leading-relaxed">
        세이프가든 뉴스는 공공기관·국제기구 자료를 근거로 정리합니다. 의심 증상은 농업기술센터 등 관계 기관에 신고해 주십시오.
      </p>
    </section>
  </div>
);

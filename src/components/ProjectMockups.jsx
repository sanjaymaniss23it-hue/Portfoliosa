import React from 'react';
import { Lock, Sparkles } from 'lucide-react';

function BrowserChrome({ url, children }) {
  return (
    <div className="w-full h-full flex flex-col rounded-xl bg-[#0B0B0D] border border-[#262626] overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-3 py-2 bg-[#141417] border-b border-[#262626] shrink-0">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#3F3F46]" />
          <span className="w-2 h-2 rounded-full bg-[#3F3F46]" />
          <span className="w-2 h-2 rounded-full bg-[#3F3F46]" />
        </div>
        <div className="flex-1 mx-2 flex items-center justify-center gap-1 px-2 py-0.5 rounded bg-[#0A0A0C] border border-[#262626] font-mono text-[9px] text-[#737373] truncate">
          <Lock className="w-2.5 h-2.5 shrink-0 text-[#525252]" />
          <span className="truncate">{url}</span>
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

/* 01 — AI Cloud Job Recruitment & Skill Matching Platform (Browser Window Mockup) */
export function JobMatchMockup() {
  const roles = [
    { title: 'Frontend Engineer', score: '94%', tags: ['React', 'Tailwind'], bar: 'w-[94%]' },
    { title: 'Full-Stack Dev', score: '89%', tags: ['Node.js', 'FastAPI'], bar: 'w-[89%]' },
    { title: 'Cloud ML Intern', score: '82%', tags: ['AWS', 'Docker'], bar: 'w-[82%]' },
  ];

  return (
    <div className="w-full h-full p-3 sm:p-4 flex items-center justify-center bg-[#09090B]">
      <BrowserChrome url="skillmatch.ai / semantic-engine">
        <div className="h-full p-3 sm:p-3.5 grid grid-cols-12 gap-2.5 text-white bg-[radial-gradient(circle_at_85%_10%,rgba(16,185,129,0.12),transparent_45%)]">
          {/* Mini Sidebar */}
          <div className="hidden sm:flex col-span-3 flex-col justify-between p-2 rounded-lg bg-[#121215] border border-[#222227]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 px-1.5 py-1">
                <Sparkles className="w-3 h-3 text-[#10B981]" />
                <span className="font-mono text-[8.5px] font-semibold tracking-wider uppercase text-white">
                  MatchAI
                </span>
              </div>
              {['Matches', 'Resumes', 'Vectors', 'AWS Logs'].map((nav, i) => (
                <div
                  key={nav}
                  className={`px-2 py-1 rounded text-[8.5px] ${
                    i === 0 ? 'bg-white/10 text-white font-semibold' : 'text-[#737373]'
                  }`}
                >
                  {nav}
                </div>
              ))}
            </div>
            <div className="px-1.5 py-1 rounded bg-[#10B981]/10 border border-[#10B981]/25 font-mono text-[7.5px] text-[#34D399]">
              FastAPI · Live
            </div>
          </div>

          {/* Main Semantic Match Feed */}
          <div className="col-span-12 sm:col-span-9 flex flex-col justify-between gap-2 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold tracking-tight text-white truncate">
                  Semantic Candidate Matches
                </p>
                <p className="font-mono text-[7.5px] text-[#737373] truncate">
                  Sentence Transformers · Cosine Similarity
                </p>
              </div>
              <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 font-mono text-[8px] text-[#34D399]">
                94% Top
              </span>
            </div>

            <div className="space-y-1.5 flex-1 flex flex-col justify-center">
              {roles.map((r) => (
                <div
                  key={r.title}
                  className="p-2 rounded-lg bg-[#121215] border border-[#222227] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9.5px] font-semibold text-white truncate">
                      {r.title}
                    </span>
                    <span className="font-mono text-[9px] font-bold text-[#34D399]">
                      {r.score}
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-[#222227] overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#34D399] ${r.bar}`} />
                  </div>
                  <div className="flex gap-1">
                    {r.tags.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded bg-[#0A0A0C] border border-[#262626] font-mono text-[7px] text-[#A3A3A3]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BrowserChrome>
    </div>
  );
}

export function renderProjectMockup(id) {
  switch (id) {
    case 'job-matching-ai':
      return <JobMatchMockup />;
    default:
      return null;
  }
}

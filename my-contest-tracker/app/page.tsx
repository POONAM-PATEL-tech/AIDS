'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

type Problem = {
  id: string;
  title: string;
  contest: string;
  subject: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
};

const SUBJECTS = [
  'Design and Analysis of Algorithm',
  'Operating System',
  'Database Management System',
  'Computer Networks',
];

const difficultyStyles: Record<string, string> = {
  Easy: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-100 text-amber-700 border-amber-200',
  Hard: 'bg-rose-100 text-rose-700 border-rose-200',
};

export default function HomePage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [selectedSubject, setSelectedSubject] = useState('Design and Analysis of Algorithm');
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('contest-tracker-theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }

    const loadProblems = async () => {
      const response = await fetch('/api/problems', { cache: 'no-store' });
      const data = await response.json();
      setProblems(data);
    };

    const loadSolvedState = async () => {
      const response = await fetch('/api/solved', { cache: 'no-store' });
      const data = await response.json();
      setSolvedIds(Array.isArray(data.solved_ids) ? data.solved_ids : []);
    };

    loadProblems();
    loadSolvedState();
  }, []);

  useEffect(() => {
    localStorage.setItem('contest-tracker-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const visibleProblems = useMemo(
    () => problems.filter((problem) => problem.subject === selectedSubject),
    [problems, selectedSubject]
  );

  const filteredProblems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return visibleProblems;

    return visibleProblems.filter((problem) => {
      return (
        problem.title.toLowerCase().includes(query) ||
        problem.contest.toLowerCase().includes(query) ||
        (problem.difficulty ?? '').toLowerCase().includes(query)
      );
    });
  }, [visibleProblems, searchTerm]);

  const contestNames = useMemo(
    () => Array.from(new Set(filteredProblems.map((problem) => problem.contest))),
    [filteredProblems]
  );

  const stats = useMemo(
    () => ({
      totalProblems: filteredProblems.length,
      contests: contestNames.length,
      subjects: SUBJECTS.length,
      solved: solvedIds.length,
    }),
    [filteredProblems.length, contestNames.length, solvedIds.length]
  );

  const toggleSolved = async (problemId: string) => {
    const nextSolvedIds = solvedIds.includes(problemId)
      ? solvedIds.filter((id) => id !== problemId)
      : [...solvedIds, problemId];

    setSolvedIds(nextSolvedIds);

    await fetch('/api/solved', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ solved_ids: nextSolvedIds }),
    });
  };

  const pageClasses = darkMode
    ? 'min-h-screen bg-slate-950 text-slate-100'
    : 'min-h-screen bg-slate-100 text-slate-800';

  const cardClasses = darkMode
    ? 'border-slate-700 bg-slate-900 text-slate-100'
    : 'border-slate-200 bg-white text-slate-900';

  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-500';
  const palePanel = darkMode ? 'bg-slate-800/80' : 'bg-white/80';
  const sidebarPanel = darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-slate-100 border-slate-200';
  const buttonSecondary = darkMode
    ? 'border-slate-700 bg-slate-800 text-slate-100 hover:border-blue-500 hover:text-blue-300'
    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700';
  const inputClass = darkMode
    ? 'border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-400 focus:border-blue-500'
    : 'border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-300';

  return (
    <main className={pageClasses}>
      <header className={`border-b ${darkMode ? 'border-slate-700 bg-slate-950/80' : 'border-slate-200 bg-white/80'} backdrop-blur-sm`}>
        <div className="mx-auto flex items-center justify-between px-5 py-4 md:px-8 lg:px-10">
          <div className="flex items-center">
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>Study Hub</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDarkMode((value) => !value)}
              className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${buttonSecondary}`}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span aria-hidden="true">{darkMode ? '☀️' : '🌙'}</span>
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex w-full flex-col lg:flex-row lg:items-start">
        <aside className={`w-full shrink-0 border-b p-5 shadow-[0_0_30px_rgba(15,23,42,0.04)] backdrop-blur-sm lg:min-h-[calc(100vh-73px)] lg:w-72 lg:border-b-0 lg:border-r lg:p-6 ${sidebarPanel}`}>
          <div className="mb-8">
            <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>Subjects</p>
            <h2 className={`mt-2 text-2xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>Library</h2>
          </div>

          <nav className="space-y-2">
            {SUBJECTS.map((subject) => {
              const isActive = subject === selectedSubject;

              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => setSelectedSubject(subject)}
                  className={`block w-full rounded-xl border px-3 py-3 text-left text-sm font-medium ${
                    isActive
                      ? darkMode
                        ? 'border-blue-500/50 bg-gradient-to-r from-blue-500/15 to-indigo-500/15 text-blue-300'
                        : 'border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm'
                      : buttonSecondary
                  }`}
                >
                  {subject}
                </button>
              );
            })}
          </nav>
        </aside>

        <section className="flex-1 p-5 md:p-8 lg:p-10">
          <div className="mb-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-6 text-white shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-100">Selected subject</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{selectedSubject}</h2>
          </div>

          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <div className={`rounded-2xl border p-4 shadow-sm ${cardClasses}`}>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${mutedText}`}>Problems</p>
              <p className={`mt-3 text-3xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{stats.totalProblems}</p>
            </div>
            <div className={`rounded-2xl border p-4 shadow-sm ${cardClasses}`}>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${mutedText}`}>Contests</p>
              <p className={`mt-3 text-3xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{stats.contests}</p>
            </div>
            <div className={`rounded-2xl border p-4 shadow-sm ${cardClasses}`}>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${mutedText}`}>Solved</p>
              <p className={`mt-3 text-3xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{stats.solved}</p>
            </div>
            <div className={`rounded-2xl border p-4 shadow-sm ${cardClasses}`}>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${mutedText}`}>Subjects</p>
              <p className={`mt-3 text-3xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{stats.subjects}</p>
            </div>
          </div>

          <div className="mb-8">
            <label className={`mb-2 block text-sm font-medium ${mutedText}`}>Search problems</label>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by title, contest or difficulty"
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${inputClass}`}
            />
          </div>

          {contestNames.length === 0 ? (
            <div className={`rounded-2xl border border-dashed p-10 text-center shadow-sm ${darkMode ? 'border-slate-700 bg-slate-900 text-slate-400' : 'border-slate-300 bg-white/80 text-slate-500'}`}>
              No problems match your search in this subject.
            </div>
          ) : (
            <div className="space-y-8">
              {contestNames.map((contest) => {
                const contestProblems = filteredProblems.filter((problem) => problem.contest === contest);

                return (
                  <div key={contest} id={contest.replace(/\s+/g, '-').toLowerCase()} className={`rounded-2xl border p-5 shadow-sm ${palePanel}`}>
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <h3 className={`text-2xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{contest}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${darkMode ? 'bg-blue-500/15 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
                        {contestProblems.length} problem{contestProblems.length > 1 ? 's' : ''}
                      </span>
                    </div>

                    <div className="grid gap-4">
                      {contestProblems.map((problem) => {
                        const isSolved = solvedIds.includes(problem.id);

                        return (
                          <div
                            key={problem.id}
                            className={`group rounded-2xl border p-5 shadow-sm ${darkMode ? 'border-slate-700 bg-slate-900/70' : 'border-slate-200 bg-gradient-to-r from-white to-slate-50'}`}
                          >
                            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                              <div className="flex-1">
                                <p className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{problem.subject}</p>
                                <h4 className={`mt-2 text-xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{problem.title}</h4>
                              </div>

                              <div className="flex items-center gap-2 self-start md:self-auto">
                                <span
                                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${difficultyStyles[problem.difficulty ?? 'Medium']}`}
                                >
                                  {problem.difficulty ?? 'Medium'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleSolved(problem.id)}
                                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                                    isSolved
                                      ? darkMode
                                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                                        : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                      : darkMode
                                        ? 'border-slate-600 bg-slate-800 text-slate-300'
                                        : 'border-slate-200 bg-slate-50 text-slate-600'
                                  }`}
                                >
                                  {isSolved ? 'Solved' : 'Mark solved'}
                                </button>
                                <Link
                                  href={`/problems/${problem.id}`}
                                  className={`rounded-full px-3 py-1 text-sm font-semibold ${darkMode ? 'bg-blue-500 text-white hover:bg-blue-400' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                                >
                                  Open →
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Dot, 
  Library, 
  Layers, 
  Settings,
  Calendar as CalendarIcon,
  Music,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Download
} from 'lucide-react';

const RAW_SONGS = [
  // January
  { id: "jan-1", day: 1, month: 0, title: "New Year's Day", artist: "U2" },
  { id: "jan-5", day: 5, month: 0, title: "January 5th", artist: "Greg Laswell" },
  { id: "jan-10", day: 10, month: 0, title: "January 10th, 2014", artist: "The World Is a Beautiful Place..." },
  { id: "jan-15", day: 15, month: 0, title: "January 15th", artist: "The Mountain Goats" },
  { id: "jan-21", day: 21, month: 0, title: "January 21st", artist: "Jeff Bernat" },
  { id: "jan-25", day: 25, month: 0, title: "25th of January", artist: "Ramy Essam" },
  
  // February
  { id: "feb-1", day: 1, month: 1, title: "February 1st", artist: "The Broadways" },
  { id: "feb-2", day: 2, month: 1, title: "February 2nd", artist: "The Mountain Goats" },
  { id: "feb-14", day: 14, month: 1, title: "Valentine's Day", artist: "David Bowie" },
  { id: "feb-15", day: 15, month: 1, title: "February 15th", artist: "The Soft Pack" },
  
  // March
  { id: "mar-2", day: 2, month: 2, title: "March 2nd", artist: "The 1975" },
  { id: "mar-4", day: 4, month: 2, title: "March 4th", artist: "The Jesus and Mary Chain" },
  { id: "mar-17", day: 17, month: 2, title: "St. Patrick's Day", artist: "John Mayer" },
  { id: "mar-23", day: 23, month: 2, title: "March 23", artist: "The Ataris" },

  // April
  { id: "apr-1", day: 1, month: 3, title: "April Fools", artist: "Rufus Wainwright" },
  { id: "apr-2", day: 2, month: 3, title: "Chili Lemon Peanuts", artist: "Sun Kil Moon" },
  { id: "apr-4", day: 4, month: 3, title: "Pride (In The Name Of Love)", artist: "U2" },
  { id: "apr-6", day: 6, month: 3, title: "April 6, 2039", artist: "Pedro The Lion" },
  { id: "apr-7", day: 7, month: 3, title: "April 7th", artist: "The Maine" },
  { id: "apr-8", day: 8, month: 3, title: "April 8th", artist: "Neutral Milk Hotel" },
  { id: "apr-10", day: 10, month: 3, title: "April 10th", artist: "Alison Moyet" },
  { id: "apr-11", day: 11, month: 3, title: "April 11", artist: "The Bunny The Bear" },
  { id: "apr-12", day: 12, month: 3, title: "Welcome", artist: "311" },
  { id: "apr-14-1", day: 14, month: 3, title: "Avril 14th", artist: "Aphex Twin", quality: "FLAC" },
  { id: "apr-14-2", day: 14, month: 3, title: "Ruination Day Part 2", artist: "Gillian Welch", quality: "128kbps" },
  { id: "apr-15", day: 15, month: 3, title: "One More Summer", artist: "The Rainmakers" },
  { id: "apr-18", day: 18, month: 3, title: "MH 4.18.2011", artist: "blink-182" },
  { id: "apr-19", day: 19, month: 3, title: "It's Sunday, April 19th and I...", artist: "Flatsound" },
  { id: "apr-20-1", day: 20, month: 3, title: "20 de abril", artist: "Celtas Cortos", quality: "320kbps" },
  { id: "apr-20-2", day: 20, month: 3, title: "4/20/02", artist: "Pearl Jam", quality: "VBR" },
  { id: "apr-21", day: 21, month: 3, title: "What Are We Gonna Do?", artist: "Dramarama" },
  { id: "apr-22", day: 22, month: 3, title: "Rally", artist: "Phoenix" },
  { id: "apr-23", day: 23, month: 3, title: "Et prometo", artist: "Ivan Herzog" },
  { id: "apr-26", day: 26, month: 3, title: "April 26", artist: "The New Division" },
  { id: "apr-29", day: 29, month: 3, title: "April 29, 1992 (Miami)", artist: "Sublime" },
  { id: "apr-30", day: 30, month: 3, title: "It's Gonna Be Me", artist: "*NSYNC" },

  // May
  { id: "may-1", day: 1, month: 4, title: "First of May", artist: "Bee Gees" },
  { id: "may-4", day: 4, month: 4, title: "May 4th", artist: "The Real McKenzies" },
  { id: "may-5", day: 5, month: 4, title: "Cinco De Mayo", artist: "Senses Fail" },
  { id: "may-10", day: 10, month: 4, title: "May 10th", artist: "Lonestar" },
  { id: "may-16", day: 16, month: 4, title: "16th of May", artist: "Lagwagon" },

  // June
  { id: "jun-1", day: 1, month: 5, title: "June 1, 1974", artist: "Kevin Ayers" },
  { id: "jun-16", day: 16, month: 5, title: "Bloomsday", artist: "The Decemberists" },
  { id: "jun-21", day: 21, month: 5, title: "June 21st", artist: "Jeff Bernat" },

  // July
  { id: "jul-3", day: 3, month: 6, title: "July 3rd", artist: "The National" },
  { id: "jul-4-1", day: 4, month: 6, title: "4th of July", artist: "Soundgarden" },
  { id: "jul-4-2", day: 4, month: 6, title: "4th of July", artist: "Sufjan Stevens" },
  { id: "jul-7", day: 7, month: 6, title: "July 7th", artist: "The National" },
  { id: "jul-14", day: 14, month: 6, title: "Bastille Day", artist: "Rush" },

  // August
  { id: "aug-12", day: 12, month: 7, title: "August 12th", artist: "Khruangbin" },
  { id: "aug-20", day: 20, month: 7, title: "August 20th", artist: "The World is a Beautiful Place..." },

  // September
  { id: "sep-1", day: 1, month: 8, title: "September 1st", artist: "The Academic" },
  { id: "sep-11", day: 11, month: 8, title: "9/11", artist: "Various Artists" },
  { id: "sep-21", day: 21, month: 8, title: "September", artist: "Earth, Wind & Fire" },
  { id: "sep-30", day: 30, month: 8, title: "September 30th", artist: "Kinny" },

  // October
  { id: "oct-1", day: 1, month: 9, title: "October 1st", artist: "The Broadways" },
  { id: "oct-31", day: 31, month: 9, title: "Halloween", artist: "Dead Kennedys" },

  // November
  { id: "nov-5", day: 5, month: 10, title: "Fifth of November", artist: "The Outfield" },
  { id: "nov-11", day: 11, month: 10, title: "11/11", artist: "The Arkells" },
  { id: "nov-25", day: 25, month: 10, title: "November 25th", artist: "Greg Laswell" },

  // December
  { id: "dec-24", day: 24, month: 11, title: "Christmas Eve", artist: "Justin Bieber" },
  { id: "dec-25", day: 25, month: 11, title: "Christmas Day", artist: "Dido" },
  { id: "dec-31", day: 31, month: 11, title: "New Year's Eve", artist: "Tom Waits" },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function App() {
  const [currentMonthIndex, setCurrentMonthIndex] = useState(3);
  const [activeTab, setActiveTab] = useState("calendar"); // calendar, audit, sources
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  // Pure logic: Filter duplicates (keep the first one found for each date)
  const { pureSongs, duplicates } = useMemo(() => {
    const seen = new Set();
    const pure = [];
    const dups = [];

    RAW_SONGS.forEach(song => {
      const key = `${song.month}-${song.day}`;
      if (seen.has(key)) {
        dups.push(song);
      } else {
        seen.add(key);
        pure.push(song);
      }
    });

    return { pureSongs: pure, duplicates: dups };
  }, []);

  const currentMonth = MONTHS[currentMonthIndex];
  const daysInMonth = new Date(2024, currentMonthIndex + 1, 0).getDate();
  
  const monthSongs = useMemo(() => {
    return pureSongs.filter(s => s.month === currentMonthIndex);
  }, [pureSongs, currentMonthIndex]);

  const stats = useMemo(() => {
    const monthDatesWithSongs = new Set(monthSongs.map(s => s.day)).size;
    return {
      totalSongs: RAW_SONGS.length,
      pureCount: pureSongs.length,
      monthTracks: monthSongs.length,
      coverage: Math.round((monthDatesWithSongs / daysInMonth) * 100),
      duplicates: duplicates.length
    };
  }, [monthSongs, pureSongs, duplicates, daysInMonth]);

  const handleFullScan = () => {
    setIsScanning(true);
    setScanProgress(0);
  };

  useEffect(() => {
    if (isScanning) {
      const timer = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(() => {
              setIsScanning(false);
              setShowNotification(true);
              setTimeout(() => setShowNotification(false), 3000);
            }, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [isScanning]);

  const handlePrevMonth = () => setCurrentMonthIndex(p => (p === 0 ? 11 : p - 1));
  const handleNextMonth = () => setCurrentMonthIndex(p => (p === 11 ? 0 : p + 1));

  const today = new Date();
  const isToday = (day) => today.getMonth() === currentMonthIndex && today.getDate() === day;

  return (
    <div className="flex h-screen bg-bg-page font-sans text-text-main overflow-hidden selection:bg-brand selection:text-white">
      {/* Sidebar Navigation */}
      <nav className="w-64 bg-bg-card border-r border-border-subtle flex flex-col shadow-[rgba(0,0,0,0.01)_1px_0_0] z-20">
        <div className="p-8">
          <div className="flex items-center gap-2.5 mb-10 group cursor-pointer">
            <div className="w-9 h-9 bg-brand rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-brand/20 group-hover:scale-110 transition-transform">
              SP
            </div>
            <h1 className="font-bold text-lg tracking-tight uppercase group-hover:text-brand transition-colors">SongPure</h1>
          </div>
          
          <div className="space-y-1.5 text-text-muted">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-3 pl-4">Navigation</p>
            <button 
              onClick={() => setActiveTab("calendar")}
              className={`flex items-center gap-3 w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                activeTab === "calendar" ? "bg-brand-light text-brand font-semibold shadow-sm shadow-brand/5" : "hover:bg-slate-50"
              }`}
            >
              <CalendarIcon size={16} />
              Calendar View
            </button>
            <button 
              onClick={() => setActiveTab("audit")}
              className={`flex items-center gap-3 w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                activeTab === "audit" ? "bg-brand-light text-brand font-semibold shadow-sm shadow-brand/5" : "hover:bg-slate-50"
              }`}
            >
              <Library size={16} />
              Duplicate Finder
            </button>
            <button 
              onClick={() => setActiveTab("sources")}
              className={`flex items-center gap-3 w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                activeTab === "sources" ? "bg-brand-light text-brand font-semibold shadow-sm shadow-brand/5" : "hover:bg-slate-50"
              }`}
            >
              <Layers size={16} />
              Source Manager
            </button>
            <button className="flex items-center gap-3 w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm transition-all hover:bg-slate-50">
              <Settings size={16} />
              Preferences
            </button>
          </div>
        </div>
        
        <div className="mt-auto p-8 border-t border-slate-100">
          <div className="bg-slate-900 rounded-xl p-4 text-white overflow-hidden relative">
            <p className="text-[10px] opacity-50 mb-2 uppercase tracking-widest font-bold">System Status</p>
            <div className="space-y-1 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="opacity-70">Scanner:</span>
                <span className={isScanning ? "text-amber-400 animate-pulse" : "text-emerald-400"}>
                  {isScanning ? "Running" : "Idle"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="opacity-70">Library:</span>
                <span className="text-brand-light font-bold">Pure</span>
              </div>
            </div>
            {isScanning && (
              <motion.div 
                className="absolute bottom-0 left-0 h-1 bg-brand" 
                initial={{ width: 0 }}
                animate={{ width: `${scanProgress}%` }}
              />
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Header Statistics */}
        <header className="h-24 bg-bg-card border-b border-border-subtle flex items-center justify-between px-10 shadow-sm z-10">
          <div className="flex gap-16">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-1.5">Raw Database</p>
              <div className="flex items-baseline gap-1">
                <p className="text-3xl font-light tracking-tight">{stats.totalSongs}</p>
                <span className="text-xs text-text-muted italic">songs</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-1.5">Duplicates</p>
              <div className="flex items-baseline gap-1">
                <p className={`text-3xl font-light tracking-tight ${stats.duplicates > 0 ? "text-accent-red" : "text-emerald-500"}`}>
                  {stats.duplicates}
                </p>
                <span className="text-xs text-text-muted italic">resolved</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-1.5">Pure Coverage</p>
              <p className={`text-3xl font-light tracking-tight ${stats.coverage < 10 ? 'text-accent-red' : 'text-text-main'}`}>
                {stats.coverage}%
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-text-muted mr-4 border-r border-slate-200 pr-4">
              <button 
                onClick={handlePrevMonth} 
                className="p-2 hover:bg-slate-100 rounded-lg transition-all active:scale-95"
              >
                <ChevronLeft size={20}/>
              </button>
              <span className="font-mono text-xs w-24 text-center font-bold tracking-widest uppercase">{currentMonth}</span>
              <button 
                onClick={handleNextMonth} 
                className="p-2 hover:bg-slate-100 rounded-lg transition-all active:scale-95"
              >
                <ChevronRight size={20}/>
              </button>
            </div>
            <button 
              onClick={handleFullScan}
              disabled={isScanning}
              className="px-6 py-2.5 border border-border-subtle rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm active:scale-95 disabled:opacity-50"
            >
              {isScanning ? `${scanProgress}%` : "Full Scan"}
            </button>
            <button className="px-6 py-2.5 bg-brand text-white rounded-lg text-sm font-semibold shadow-lg shadow-brand/20 hover:scale-[1.02] transition-all flex items-center gap-2 active:scale-95">
              <Download size={16} />
              Pure Export
            </button>
          </div>
        </header>

        {/* Content Area Rendering */}
        <div className="flex-1 p-10 overflow-auto scroll-smooth bg-slate-50/30">
          <AnimatePresence mode="wait">
            {activeTab === "calendar" && (
              <motion.div 
                key="calendar" 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-[1400px] mx-auto"
              >
                <div className="flex justify-between items-end mb-10">
                  <div className="space-y-1">
                    <h2 className="text-4xl font-bold tracking-tighter capitalize">{currentMonth} Audit</h2>
                    <p className="text-text-muted text-sm font-medium tracking-tight">One unique track assigned to each date. No duplicates allowed.</p>
                  </div>
                  <div className="flex bg-white p-1 rounded-xl border border-border-subtle shadow-sm">
                    <button className="px-5 py-2 text-[10px] font-bold uppercase tracking-widest bg-brand text-white rounded-lg shadow-sm">Grid View</button>
                    <button className="px-5 py-2 text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-text-main transition-all">Audit Log</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-6">
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const songs = monthSongs.filter(s => s.day === day);
                    const active = isToday(day);

                    return (
                      <motion.div
                        key={`${currentMonthIndex}-${day}`}
                        whileHover={{ y: -4 }}
                        className={`relative aspect-[4/5] bg-bg-card rounded-2xl p-5 border flex flex-col transition-all duration-300 shadow-sm ${
                          active 
                            ? "border-brand ring-4 ring-brand/5 shadow-xl shadow-brand/5 z-10 bg-white" 
                            : "border-border-subtle hover:border-brand/40 hover:shadow-lg bg-white"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-6">
                          <span className={`text-4xl font-bold tracking-tighter ${active ? "text-brand" : "text-slate-200"}`}>
                            {day < 10 ? `0${day}` : day}
                          </span>
                          {songs.length > 0 && (
                            <div className="flex h-5 w-5 bg-brand-light text-brand text-[10px] font-bold rounded-full items-center justify-center">
                              <CheckCircle2 size={12} />
                            </div>
                          )}
                        </div>

                        <div className="flex-1 space-y-4 overflow-hidden relative">
                          {songs.map((song, idx) => (
                            <div key={idx} className="flex gap-3 items-start animate-in slide-in-from-bottom-2 duration-500">
                              <div className="w-1 h-3.5 bg-brand rounded-full mt-0.5 shrink-0 opacity-40"></div>
                              <div className="min-w-0">
                                <h3 className="text-[11px] font-bold text-text-main leading-tight tracking-tight line-clamp-2 uppercase">
                                  {song.title}
                                </h3>
                                <p className="text-[10px] text-text-muted font-medium italic truncate">
                                  {song.artist}
                                </p>
                              </div>
                            </div>
                          ))}
                          
                          {songs.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-xl opacity-20 hover:opacity-40 transition-opacity">
                              <Music className="text-slate-300 mb-2" size={24} strokeWidth={1}/>
                              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Unassigned</span>
                            </div>
                          )}
                        </div>

                        {active && (
                          <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-1 bg-brand text-white text-[8px] font-bold rounded-md uppercase tracking-tighter">
                            <Dot size={12} className="fill-current -ml-1"/>
                            Today
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "audit" && (
              <motion.div 
                key="audit"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-[1000px] mx-auto space-y-6"
              >
                <div className="bg-white rounded-2xl border border-border-subtle p-8 shadow-sm">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight">Duplicate Resolution</h2>
                      <p className="text-text-muted text-sm italic">Identifying and filtering redundant tracks to maintain data purity.</p>
                    </div>
                    <button 
                      onClick={() => setShowNotification(true)}
                      className="px-4 py-2 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-lg flex items-center gap-2 hover:bg-emerald-100 transition-all shadow-sm shadow-emerald-600/5 group"
                    >
                      <RotateCcw size={14} className="group-hover:rotate-180 transition-transform duration-500"/>
                      Resolve All
                    </button>
                  </div>

                  <div className="space-y-4">
                    {duplicates.length > 0 ? (
                      duplicates.map((song, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 border border-slate-100 rounded-xl hover:border-brand-light transition-all group">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-rose-50 text-rose-500 rounded-lg flex items-center justify-center font-bold text-xs">
                              <AlertTriangle size={16} />
                            </div>
                            <div>
                              <div className="flex items-center gap-3">
                                <h4 className="font-bold text-sm uppercase tracking-tight">{song.title}</h4>
                                <span className="text-[10px] font-mono text-text-muted opacity-50">#dup-{song.id}</span>
                              </div>
                              <p className="text-xs text-text-muted font-medium italic">{song.artist} — {MONTHS[song.month]} {song.day}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono font-bold text-slate-400 mr-2 uppercase tracking-widest">{song.quality || "FLAC"}</span>
                            <button className="p-2.5 text-text-muted hover:text-brand hover:bg-white rounded-lg border border-transparent hover:border-brand-light transition-all">
                              <Layers size={16} />
                            </button>
                            <button className="p-2.5 text-rose-400 hover:text-rose-600 hover:bg-white rounded-lg border border-transparent hover:border-rose-100 transition-all">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                        <CheckCircle2 size={48} className="text-emerald-500" />
                        <p className="font-bold uppercase tracking-widest text-xs">Database is Pure</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-indigo-900 rounded-2xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden group">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                  <h3 className="text-xl font-bold mb-2">Metadata Fixer</h3>
                  <p className="text-indigo-200 text-sm mb-8 opacity-80">Batch update dates, fixed casing, and normalized artist names for optimized calendar lookups.</p>
                  <button className="px-8 py-3 bg-white text-indigo-900 font-bold rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Run Batch Fix</button>
                </div>
              </motion.div>
            )}

            {activeTab === "sources" && (
              <motion.div 
                key="sources"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-[800px] mx-auto text-center py-20"
              >
                <div className="w-16 h-16 bg-brand-light text-brand rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Layers size={32} />
                </div>
                <h2 className="text-2xl font-bold mb-2">External Source Manager</h2>
                <p className="text-text-muted text-sm mb-8">Connect your Spotify, Discogs, or local drive to sync dates and expand coverage.</p>
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                   <div className="p-6 bg-white border border-border-subtle rounded-2xl shadow-sm hover:border-brand transition-all cursor-pointer">
                      <div className="flex h-10 w-10 bg-slate-50 items-center justify-center rounded-xl mb-4 transition-all">
                        <Dot className="text-emerald-500 fill-emerald-500" />
                      </div>
                      <h4 className="font-bold text-xs uppercase tracking-widest mb-1">Local Files</h4>
                      <p className="text-[10px] text-text-muted italic">Scanning: 14k tracks</p>
                   </div>
                   <div className="p-6 bg-white border border-border-subtle rounded-2xl shadow-sm border-dashed opacity-50 hover:opacity-100 transition-all cursor-pointer">
                      <div className="flex h-10 w-10 bg-slate-50 items-center justify-center rounded-xl mb-4">
                        <Dot className="text-slate-300 fill-slate-300" />
                      </div>
                      <h4 className="font-bold text-xs uppercase tracking-widest mb-1 text-slate-400">Spotify Sync</h4>
                      <p className="text-[10px] italic">Locked (Upgrade Required)</p>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Global Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 right-10 bg-slate-900 text-white px-8 py-4 rounded-2xl flex items-center gap-4 shadow-2xl z-50 border border-white/10"
          >
            <CheckCircle2 className="text-emerald-400" size={20} />
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight">Resolution Complete</span>
              <span className="text-[11px] opacity-70 italic font-mono">Database is fully pure — Duplicates resolved.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

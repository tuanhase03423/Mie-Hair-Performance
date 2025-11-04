
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useSettings } from '../context/SettingsContext';
import { supabase } from '../lib/supabase';
import type { TimeEntry, DailyNote } from '../types';
import type { Session } from '@supabase/supabase-js';
import { PlayIcon, StopIcon, ClockIcon, BriefcaseIcon, BarChartIcon, ClipboardListIcon, PlusIcon, EditIcon, DocumentTextIcon, PaperclipIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import MonthlyChart from './MonthlyChart';
import { SummaryHeader } from './SummaryHeader';

interface EmployeeDashboardProps {
    session: Session | null;
    dataVersion: number;
    onOpenNoteModal: (date: Date, note: DailyNote | null, ownerId: string) => void;
    onManageEntries: () => void;
}

const calculateHours = (startISO: string, endISO: string | null) => {
    if (!endISO) return 0;
    const startDate = new Date(startISO);
    const endDate = new Date(endISO);
    const durationMs = endDate.getTime() - startDate.getTime();
    if (durationMs < 0) return 0;
    return durationMs / (1000 * 60 * 60);
};

const formatDuration = (hours: number) => {
    const totalMinutes = Math.floor(hours * 60);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return `${h}h ${m}m`;
};

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ session, dataVersion, onOpenNoteModal, onManageEntries }) => {
    const { t, language } = useSettings();
    const [calendarDate, setCalendarDate] = useState(new Date());
    const [summaryRange, setSummaryRange] = useState<{ start: Date, end: Date }>({ start: new Date(), end: new Date() });

    const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
    const [dailyNotes, setDailyNotes] = useState<DailyNote[]>([]);
    const [loading, setLoading] = useState(true);
    
    const timeZone = 'Asia/Ho_Chi_Minh';

    const timeFormatter = useMemo(() => new Intl.DateTimeFormat(language, { hour: '2-digit', minute: '2-digit', timeZone }), [language, timeZone]);
    const dateTimeFormatter = useMemo(() => new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short', timeZone }), [language, timeZone]);
    const ymdFormatter = useMemo(() => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone }), [timeZone]);

    const fetchData = useCallback(async (user_id: string, start: Date, end: Date) => {
        setLoading(true);

        const startISO = start.toISOString();
        const endISO = end.toISOString();
        
        const startYMD = ymdFormatter.format(start);
        const endYMD = ymdFormatter.format(end);

        const [entriesResult, notesResult] = await Promise.all([
            supabase.from('time_entries').select('*').eq('user_id', user_id).gte('start_time', startISO).lt('start_time', endISO).order('start_time', { ascending: true }),
            supabase.from('daily_notes').select('*').eq('user_id', user_id).gte('date', startYMD).lte('date', endYMD)
        ]);

        if (entriesResult.error) console.error("Error fetching time entries:", entriesResult.error.message);
        else setTimeEntries(entriesResult.data);
        
        if (notesResult.error) console.error("Error fetching daily notes:", notesResult.error.message);
        else setDailyNotes(notesResult.data || []);

        setLoading(false);
    }, [ymdFormatter]);
    
     useEffect(() => {
        const startOfMonth = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
        const endOfMonth = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
        if (session) {
            fetchData(session.user.id, startOfMonth, endOfMonth);
        } else {
            setTimeEntries([]);
            setDailyNotes([]);
            setLoading(false);
        }
    }, [session, calendarDate, fetchData, dataVersion]);

    const onRangeUpdate = useCallback(({start, end}: {start: Date, end: Date}) => {
        setSummaryRange({start, end});
    }, []);
    
    const onCustomMonthChange = useCallback((newDate: Date) => {
        setCalendarDate(newDate);
    }, []);

    const entriesForSummary = useMemo(() => {
        const startMs = summaryRange.start.getTime();
        const endMs = summaryRange.end.getTime();
        return timeEntries.filter(e => {
            const entryStartMs = new Date(e.start_time).getTime();
            return entryStartMs >= startMs && entryStartMs < endMs;
        });
    }, [timeEntries, summaryRange]);

    return (
        <div className="w-full animate-fadeInUp">
            <h1 className="text-4xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[var(--gradient-from)] to-[var(--gradient-to)] dark:from-[var(--accent-color-dark)] dark:to-[var(--gradient-to)] pb-2">
                {t.employeeDashboard}
            </h1>
            <SummaryHeader onRangeUpdate={onRangeUpdate} onCustomMonthChange={onCustomMonthChange} customMonthDate={calendarDate} title={t.monthlySummary} onManageEntries={onManageEntries} />
            <MonthlySummary entries={entriesForSummary} />
            {session && <MonthlyChart entries={entriesForSummary} currentDate={summaryRange.start} timeFormatter={timeFormatter} dateTimeFormatter={dateTimeFormatter} />}
            <div className="bg-white dark:bg-gray-800/50 rounded-lg shadow-md p-4 mt-6">
                <CalendarHeader 
                    currentDate={calendarDate} 
                    onPrevMonth={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1))} 
                    onNextMonth={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1))} 
                    onSetToday={() => setCalendarDate(new Date())}
                />
                <CalendarGrid 
                    currentDate={calendarDate} 
                    entries={timeEntries} 
                    notes={dailyNotes} 
                    loading={loading}
                    onOpenNoteModal={(date, note) => onOpenNoteModal(date, note, session!.user.id)}
                    dateTimeFormatter={dateTimeFormatter} 
                    timeFormatter={timeFormatter} 
                    ymdFormatter={ymdFormatter} 
                />
            </div>
        </div>
    );
};

const CalendarHeader: React.FC<{ currentDate: Date; onPrevMonth: () => void; onNextMonth: () => void; onSetToday: () => void; }> = ({ currentDate, onPrevMonth, onNextMonth, onSetToday }) => {
    const { t } = useSettings();
    const monthName = t.monthNames[currentDate.getMonth()];
    const year = currentDate.getFullYear();

    return (
        <div className="flex flex-wrap justify-between items-center mb-4 px-2 gap-2">
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{t.dashboardTitle}</h2>
            <div className="flex items-center gap-2 sm:gap-4">
                <button onClick={onPrevMonth} className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><ChevronLeftIcon/></button>
                <h3 className="text-lg font-bold text-center whitespace-nowrap">{`${monthName} ${year}`}</h3>
                <button onClick={onNextMonth} className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><ChevronRightIcon/></button>
            </div>
            <div className="flex items-center gap-2">
                <button onClick={onSetToday} className="px-3 py-1 text-sm font-semibold rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">{t.today}</button>
            </div>
        </div>
    );
};

const CalendarGrid: React.FC<{ currentDate: Date; entries: TimeEntry[]; notes: DailyNote[]; loading: boolean; onOpenNoteModal: (date: Date, note: DailyNote | null) => void; timeFormatter: Intl.DateTimeFormat; dateTimeFormatter: Intl.DateTimeFormat; ymdFormatter: Intl.DateTimeFormat; }> = ({ currentDate, entries, notes, loading, onOpenNoteModal, timeFormatter, dateTimeFormatter, ymdFormatter }) => {
    const { t } = useSettings();

    const daysInMonth = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const date = new Date(Date.UTC(year, month, 1));
        const days = [];
        const firstDayUTC = date.getUTCDay();
        for (let i = 0; i < firstDayUTC; i++) days.push(null);
        while (date.getUTCMonth() === month) {
            days.push(new Date(date));
            date.setUTCDate(date.getUTCDate() + 1);
        }
        return days;
    }, [currentDate]);

    if (loading) return <div className="text-center p-10 text-gray-500">Loading entries...</div>;

    const todayYMD = ymdFormatter.format(new Date());

    return (
        <div>
            <div className="grid grid-cols-7 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">
                {t.dayNames.map(day => <div key={day}>{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {daysInMonth.map((day, index) => {
                    if (!day) return <div key={`empty-${index}`} className="min-h-[6rem]"></div>;
                    
                    const dayYMD = ymdFormatter.format(day);
                    const dayNumber = day.getUTCDate();
                    
                    const dailyEntries = entries.filter(e => ymdFormatter.format(new Date(e.start_time)) === dayYMD);
                    const totalHoursWorked = dailyEntries.reduce((sum, entry) => sum + calculateHours(entry.start_time, entry.end_time), 0);
                    const dayNote = notes.find(n => n.date === dayYMD);
                    const isToday = dayYMD === todayYMD;

                    const borderClass = isToday ? 'border-[var(--accent-color)]' : 'border-gray-200 dark:border-gray-700';
                    const hoursDisplayClass = 'bg-sky-100/60 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300';

                    return (
                        <div key={dayYMD} className={`group relative min-h-[6rem] rounded-lg text-left flex flex-col transition-all duration-300 ease-in-out border hover:shadow-lg hover:scale-105 hover:shadow-[var(--accent-color)]/20 ${borderClass}`}>
                            <div className="p-2 flex justify-start items-start h-7">
                                <span className={`font-semibold text-xs ${isToday ? 'text-white bg-[var(--accent-color)] rounded-full w-5 h-5 flex items-center justify-center' : 'text-gray-800 dark:text-gray-200'}`}>{dayNumber}</span>
                            </div>
                            <div className="flex-grow flex items-center justify-center">
                                <button onClick={() => onOpenNoteModal(day, dayNote || null)} className="p-2 rounded-full transition-colors hover:bg-gray-200/70 dark:hover:bg-gray-700/70" aria-label={dayNote ? `View or edit note for day ${dayNumber}` : `Add note for day ${dayNumber}`}>
                                    {dayNote ? (<div className="relative"><DocumentTextIcon size={24} className="text-[var(--accent-color)]" />{dayNote.file_url && <PaperclipIcon size={10} className="absolute -top-1 -right-1 text-white bg-[var(--accent-color)] dark:bg-[var(--accent-color-dark)] rounded-full p-0.5 ring-2 ring-white dark:ring-gray-800" />}</div>) : (<PlusIcon size={20} className="text-gray-400 transition-opacity opacity-0 group-hover:opacity-100" />)}
                                </button>
                            </div>
                            <div className={`p-1 text-center cursor-pointer group/tooltip h-7`}>
                                {dailyEntries.length > 0 && (
                                    <>
                                        <p className={`text-xs font-bold ${hoursDisplayClass} rounded-md py-0.5`}>{totalHoursWorked.toFixed(2)}<span className="hidden sm:inline"> {t.totalHours}</span></p>
                                        <div className="absolute bottom-full mb-2 w-max max-w-xs bg-gray-800 text-white text-xs rounded-lg shadow-lg p-3 z-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none">
                                            <div className="font-bold border-b border-gray-600 pb-1 mb-2">Shifts on {dateTimeFormatter.format(day).split(',')[0]}</div>
                                            <ul className="space-y-1">{dailyEntries.map((entry) => <li key={entry.id}><span>{timeFormatter.format(new Date(entry.start_time))} - {entry.end_time ? timeFormatter.format(new Date(entry.end_time)) : 'Now'}</span><span className="font-semibold ml-2">({formatDuration(calculateHours(entry.start_time, entry.end_time))})</span></li>)}</ul>
                                            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-gray-800"></div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const MonthlySummary: React.FC<{ entries: TimeEntry[]; }> = ({ entries }) => {
    const { t } = useSettings();
    const stats = useMemo(() => {
        const dailyHoursMap = new Map<string, number>();
        entries.forEach(entry => {
            const dateStr = new Date(entry.start_time).toISOString().split('T')[0];
            dailyHoursMap.set(dateStr, (dailyHoursMap.get(dateStr) || 0) + calculateHours(entry.start_time, entry.end_time));
        });
        const totalHours = Array.from(dailyHoursMap.values()).reduce((sum, h) => sum + h, 0);
        const totalDays = dailyHoursMap.size;
        const totalShifts = entries.filter(e => e.end_time).length;
        return { totalHours, totalDays, totalShifts, averageHours: totalDays > 0 ? totalHours / totalDays : 0 };
    }, [entries]);

    const statCards = [
        { icon: <ClockIcon className="text-blue-500" />, label: t.totalHoursWorked, value: stats.totalHours.toFixed(2) },
        { icon: <BriefcaseIcon className="text-green-500" />, label: t.totalWorkDays, value: stats.totalDays },
        { icon: <ClipboardListIcon className="text-indigo-500"/>, label: t.totalShifts, value: stats.totalShifts },
        { icon: <BarChartIcon className="text-purple-500" />, label: t.averageHoursPerDay, value: stats.averageHours.toFixed(2) },
    ];
    return (
        <div className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((card, index) => <div key={index} className="bg-white dark:bg-gray-800/50 rounded-lg shadow-md p-4 flex items-center gap-4"><div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full">{card.icon}</div><div><p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p><p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{card.value}</p></div></div>)}
            </div>
        </div>
    );
};

export default EmployeeDashboard;

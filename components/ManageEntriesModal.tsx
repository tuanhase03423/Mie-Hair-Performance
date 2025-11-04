
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import type { Session } from '@supabase/supabase-js';
import type { TimeEntry } from '../types';
import { useSettings } from '../context/SettingsContext';
import { XIcon, PlusIcon, EditIcon, SpinnerIcon } from './Icons';

interface ManageEntriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: Session | null;
  onAddEntry: () => void;
  onEditEntry: (entry: TimeEntry) => void;
}

const formatDuration = (startISO: string, endISO: string | null) => {
    if (!endISO) return 'In Progress';
    const durationMs = new Date(endISO).getTime() - new Date(startISO).getTime();
    if (durationMs < 0) return 'Invalid';
    const totalMinutes = Math.floor(durationMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes}m`;
};

const EntryList: React.FC<{ entries: TimeEntry[], onEditEntry: (entry: TimeEntry) => void }> = ({ entries, onEditEntry }) => {
    const { language } = useSettings();
    const dateTimeFormatter = useMemo(() => new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' }), [language]);
    
    return (
        <ul className="space-y-3 mt-3">
            {entries.map(entry => (
                <li key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg animate-fadeIn">
                    <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-200">{dateTimeFormatter.format(new Date(entry.start_time))}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Duration: {formatDuration(entry.start_time, entry.end_time)}</p>
                    </div>
                    <button onClick={() => onEditEntry(entry)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600 shadow-sm transition-colors">
                       <EditIcon size={14} /> Edit
                    </button>
                </li>
            ))}
        </ul>
    );
};

const ManageEntriesModal: React.FC<ManageEntriesModalProps> = ({ isOpen, onClose, session, onAddEntry, onEditEntry }) => {
    const { t } = useSettings();
    const [recentLoading, setRecentLoading] = useState(true);
    const [recentEntries, setRecentEntries] = useState<TimeEntry[]>([]);
    
    const [selectedDate, setSelectedDate] = useState('');
    const [dateEntries, setDateEntries] = useState<TimeEntry[]>([]);
    const [dateLoading, setDateLoading] = useState(false);

    const fetchRecentEntries = useCallback(async () => {
        if (!session) return;
        setRecentLoading(true);
        const { data, error } = await supabase
            .from('time_entries')
            .select('*')
            .eq('user_id', session.user.id)
            .order('start_time', { ascending: false })
            .limit(5);
        
        if (error) {
            console.error("Error fetching recent entries:", error);
        } else {
            setRecentEntries(data || []);
        }
        setRecentLoading(false);
    }, [session]);

    const fetchEntriesForDate = useCallback(async (date: string) => {
        if (!session || !date) return;
        setDateLoading(true);
        
        const startDate = new Date(date);
        startDate.setUTCHours(0, 0, 0, 0);
        const endDate = new Date(startDate);
        endDate.setUTCDate(endDate.getUTCDate() + 1);

        const { data, error } = await supabase
            .from('time_entries')
            .select('*')
            .eq('user_id', session.user.id)
            .gte('start_time', startDate.toISOString())
            .lt('start_time', endDate.toISOString())
            .order('start_time', { ascending: true });
        
        if (error) {
            console.error(`Error fetching entries for ${date}:`, error);
            setDateEntries([]);
        } else {
            setDateEntries(data || []);
        }
        setDateLoading(false);
    }, [session]);

    useEffect(() => {
        if (isOpen) {
            fetchRecentEntries();
            setSelectedDate(new Date().toISOString().split('T')[0]);
            setDateEntries([]);
        }
    }, [isOpen, fetchRecentEntries]);

    useEffect(() => {
        if (selectedDate) {
            fetchEntriesForDate(selectedDate);
        } else {
            setDateEntries([]);
        }
    }, [selectedDate, fetchEntriesForDate]);
    
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-start md:items-center p-4 pt-16 md:pt-4 animate-fadeIn"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="manage-entries-modal-title"
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg transform transition-all duration-300 ease-out animate-fadeInUp max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 pb-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 id="manage-entries-modal-title" className="text-2xl font-bold text-gray-800 dark:text-gray-100">{t.manageEntries}</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Add a new entry or edit existing ones.</p>
                        </div>
                        <button 
                            type="button"
                            onClick={onClose} 
                            className="p-2 -mt-2 -mr-2 rounded-full text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10"
                            aria-label={t.close}
                        >
                            <XIcon size={24} />
                        </button>
                    </div>
                     <button 
                        onClick={onAddEntry}
                        className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-500 rounded-md shadow-md hover:scale-105 transition-transform"
                    >
                        <PlusIcon size={16} /> {t.addNewTimeEntry}
                    </button>
                </div>

                <div className="overflow-y-auto p-6">
                    <div>
                        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Find by Date</h3>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] sm:text-sm"
                        />
                         {dateLoading ? (
                            <div className="flex justify-center items-center py-8"><SpinnerIcon size={24} className="animate-spin text-[var(--accent-color)]"/></div>
                        ) : dateEntries.length > 0 ? (
                            <EntryList entries={dateEntries} onEditEntry={onEditEntry} />
                        ) : selectedDate && !dateLoading ? (
                            <p className="text-center text-sm text-gray-500 dark:text-gray-400 py-8">No entries found for this date.</p>
                        ) : null}
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-700 my-6"></div>

                    <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Recent Entries</h3>
                    {recentLoading ? (
                        <div className="flex justify-center items-center py-8">
                            <SpinnerIcon size={24} className="animate-spin text-[var(--accent-color)]"/>
                        </div>
                    ) : recentEntries.length > 0 ? (
                        <EntryList entries={recentEntries} onEditEntry={onEditEntry} />
                    ) : (
                        <p className="text-center text-sm text-gray-500 dark:text-gray-400 py-8">No recent entries found.</p>
                    )}
                </div>
                 <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-3 flex justify-end items-center rounded-b-2xl border-t border-gray-200 dark:border-gray-700">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600 shadow-sm transition-colors">{t.close}</button>
                </div>
            </div>
        </div>
    );
};

export default ManageEntriesModal;
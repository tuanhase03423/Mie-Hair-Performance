
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import AuthModal from './components/Auth';
import AccountModal from './components/AccountModal';
import UserGuideModal from './components/UserGuide';
import EmployeeDashboard from './components/EmployeeDashboard';
import AdminDashboard from './components/AdminDashboard';
import TimeEntryModal from './components/TimeEntryModal';
import DailyNoteModal from './components/DailyNoteModal';
import ManageEntriesModal from './components/ManageEntriesModal'; // New Import
import { useLocalStorage } from './hooks/useLocalStorage';
import { translations } from './translations';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import type { Session } from '@supabase/supabase-js';
import type { Profile, TimeEntry, DailyNote } from './types';
import { QuestionMarkCircleIcon } from './components/Icons';
import { SettingsContext, SettingsContextType } from './context/SettingsContext';

const SupabaseNotConfigured: React.FC = () => (
  <div className="flex flex-col justify-center items-center text-center flex-grow animate-fadeIn bg-amber-100 dark:bg-amber-900/30 p-8 rounded-lg border border-amber-300 dark:border-amber-700">
    <h2 className="text-2xl font-bold text-amber-700 dark:text-amber-300">Supabase Not Configured</h2>
    <p className="mt-4 text-lg text-amber-800 dark:text-amber-400">
      To enable authentication and timesheet features, you need to configure your Supabase credentials.
    </p>
    <p className="mt-2">Please update the following file with your project's URL and anon key:</p>
    <p className="mt-2 font-mono bg-amber-200 dark:bg-gray-700 p-2 rounded text-sm text-amber-900 dark:text-amber-200">
      lib/supabase.ts
    </p>
     <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
      Note: Remember to run the SQL provided in the response to set up your database tables.
    </p>
  </div>
);

const AppContainer: React.FC<{ session: Session | null }> = ({ session }) => {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'dark');
  const [language, setLanguage] = useLocalStorage<keyof typeof translations>('language', 'vi');
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isUserGuideOpen, setIsUserGuideOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  
  const [isAdminView, setIsAdminView] = useState(false);
  const [activeShift, setActiveShift] = useState<TimeEntry | null>(null);
  const [dataVersion, setDataVersion] = useState(0);

  const [isTimeEntryModalOpen, setIsTimeEntryModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<TimeEntry | Partial<TimeEntry> | null>(null);
  const [isManageEntriesModalOpen, setIsManageEntriesModalOpen] = useState(false); // New State

  // Daily Note Modal State - Lifted to App level
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [selectedDateForNote, setSelectedDateForNote] = useState<Date | null>(null);
  const [activeNote, setActiveNote] = useState<DailyNote | null>(null);
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [noteModalError, setNoteModalError] = useState<string | null>(null);
  const [noteOwnerId, setNoteOwnerId] = useState<string | null>(null);
  const [isNoteReadOnly, setIsNoteReadOnly] = useState(false);
  const ymdFormatter = useMemo(() => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' }), []);


  const refreshData = useCallback(() => setDataVersion(v => v + 1), []);

  const fetchActiveShift = useCallback(async (user: Session['user'] | null) => {
    if (!user) {
        setActiveShift(null);
        return;
    }
    const { data, error } = await supabase.from('time_entries').select('*').eq('user_id', user.id).is('end_time', null).single();
    if (error && error.code !== 'PGRST116') console.error("Error fetching active shift:", error.message);
    else setActiveShift(data);
  }, []);

  useEffect(() => {
    fetchActiveShift(session?.user ?? null);
  }, [session, fetchActiveShift, dataVersion]);

  const handleStartShift = async () => {
    if (!session) return;
    const { error } = await supabase.from('time_entries').insert({ user_id: session.user.id, start_time: new Date().toISOString() });
    if (error) console.error("Error starting shift:", error);
    else refreshData();
  };

  const handleEndShift = async () => {
    if (!session || !activeShift) return;
    const { error } = await supabase.from('time_entries').update({ end_time: new Date().toISOString() }).eq('id', activeShift.id);
    if (error) console.error("Error ending shift:", error);
    else refreshData();
  };

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
  }, [theme]);

  const getProfile = useCallback(async (user: Session['user'] | null) => {
      if (!user) return;
      setLoadingProfile(true);
      try {
          const { data, error } = await supabase.from('profiles').select(`*`).eq('id', user.id).single();
          if (error && error.code !== 'PGRST116') throw error;
          if (data) setProfile(data);
          else setIsAdminView(false);
      } catch (error: any) {
          console.error('Error fetching profile:', error.message);
      } finally {
          setLoadingProfile(false);
      }
  }, []);

  useEffect(() => {
    if (session) getProfile(session.user);
    else {
      setProfile(null);
      setLoadingProfile(false);
      setIsAdminView(false);
    }
  }, [session, getProfile]);
  
  const handleSaveEntry = async (entry: Partial<TimeEntry>) => {
      if (!session) return;
      const user_id = 'user_id' in entry ? entry.user_id : session.user.id;
      const { error } = (entry as TimeEntry).id
          ? await supabase.from('time_entries').update({ ...entry, user_id }).eq('id', (entry as TimeEntry).id)
          : await supabase.from('time_entries').insert({ ...entry, user_id });
      if (error) console.error("Error saving entry:", error);
      else {
          refreshData();
          setIsTimeEntryModalOpen(false);
          setEditingEntry(null);
      }
  };

  const openAddEntryModal = () => {
      const targetDate = new Date();
      const start = new Date(targetDate); start.setHours(9, 0, 0, 0);
      const end = new Date(targetDate); end.setHours(17, 0, 0, 0);
      setEditingEntry({ start_time: start.toISOString(), end_time: end.toISOString() });
      setIsTimeEntryModalOpen(true);
  };
  
  const openEditEntryModal = (entry: TimeEntry) => {
      setEditingEntry(entry);
      setIsTimeEntryModalOpen(true);
  };

  const openManageEntriesModal = () => setIsManageEntriesModalOpen(true);
  const closeManageEntriesModal = () => setIsManageEntriesModalOpen(false);

  // Daily Note Modal Handlers (Global)
  const handleOpenNoteModal = useCallback((date: Date, note: DailyNote | null, ownerId: string, readOnly: boolean = false) => {
      setSelectedDateForNote(date);
      setActiveNote(note);
      setNoteOwnerId(ownerId);
      setIsNoteReadOnly(readOnly);
      setNoteModalError(null);
      setIsNoteModalOpen(true);
  }, []);

  const handleCloseNoteModal = useCallback(() => {
      setIsNoteModalOpen(false);
      setTimeout(() => { // Delay reset to allow fade out animation
          setSelectedDateForNote(null);
          setActiveNote(null);
          setNoteOwnerId(null);
          setNoteModalError(null);
          setIsNoteReadOnly(false);
      }, 300);
  }, []);

  const handleSaveNote = useCallback(async ({ noteText, file, removeExistingFile }: { noteText: string; file: File | null; removeExistingFile: boolean }) => {
      if (!noteOwnerId || !selectedDateForNote) return;
      setIsSavingNote(true);
      setNoteModalError(null);
      let file_url = activeNote?.file_url || null;

      try {
          const canManage = profile?.role === 'admin' || noteOwnerId === session?.user.id;
          if (!canManage) throw new Error("Permission denied to save this note.");

          if ((removeExistingFile || file) && activeNote?.file_url) {
              const oldFilePath = activeNote.file_url.split('/daily_attachments/')[1];
              await supabase.storage.from('daily_attachments').remove([oldFilePath]);
              file_url = null;
          }
          if (file) {
              const filePath = `${noteOwnerId}/${ymdFormatter.format(selectedDateForNote)}/${Date.now()}-${file.name}`;
              const { error: uploadError } = await supabase.storage.from('daily_attachments').upload(filePath, file);
              if (uploadError) throw uploadError;
              const { data: urlData } = supabase.storage.from('daily_attachments').getPublicUrl(filePath);
              file_url = urlData.publicUrl;
          }

          const noteToSave = { user_id: noteOwnerId, date: ymdFormatter.format(selectedDateForNote), note: noteText, file_url: file_url };
          const { error } = await supabase.from('daily_notes').upsert(noteToSave, { onConflict: 'user_id, date' });
          if (error) throw error;
          
          refreshData();
          handleCloseNoteModal();
      } catch(error: any) {
          console.error("Error saving note:", error.message);
          setNoteModalError(error.message);
      } finally {
          setIsSavingNote(false);
      }
  }, [session, profile, noteOwnerId, selectedDateForNote, activeNote, refreshData, handleCloseNoteModal, ymdFormatter]);

  const handleDeleteNote = useCallback(async () => {
      if (!noteOwnerId || !activeNote) return;
      setIsSavingNote(true);
      setNoteModalError(null);
      try {
          const canManage = profile?.role === 'admin' || noteOwnerId === session?.user.id;
          if (!canManage) throw new Error("Permission denied to delete this note.");

          if (activeNote.file_url) {
              const filePath = activeNote.file_url.split('/daily_attachments/')[1];
              await supabase.storage.from('daily_attachments').remove([filePath]);
          }
          const { error } = await supabase.from('daily_notes').delete().eq('id', activeNote.id);
          if (error) throw error;

          refreshData();
          handleCloseNoteModal();
      } catch(error: any) {
           console.error("Error deleting note:", error.message);
           setNoteModalError(error.message);
      } finally {
           setIsSavingNote(false);
      }
  }, [session, profile, noteOwnerId, activeNote, refreshData, handleCloseNoteModal]);


  const t = translations[language];
  const handleSignOut = async () => {
    if (!isSupabaseConfigured) return;
    await supabase.auth.signOut();
  };

  const settingsContextValue: SettingsContextType = { theme, setTheme, language, setLanguage, t };
  
  const renderDashboard = () => {
      if (loadingProfile) {
          return <div className="text-center p-8">Loading user data...</div>;
      }
      
      if (profile?.role === 'admin' && isAdminView) {
          return <AdminDashboard onOpenNoteModal={handleOpenNoteModal} onManageEntries={openManageEntriesModal} />;
      }
      
      return <EmployeeDashboard session={session} dataVersion={dataVersion} onOpenNoteModal={handleOpenNoteModal} onManageEntries={openManageEntriesModal} />;
  }

  return (
    <SettingsContext.Provider value={settingsContextValue}>
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen font-sans flex flex-col">
        <Header 
          session={session}
          profile={profile}
          handleSignOut={handleSignOut}
          onSignInClick={() => setIsAuthModalOpen(true)}
          onAccountClick={() => setIsAccountModalOpen(true)}
          isAdminView={isAdminView}
          setIsAdminView={setIsAdminView}
          activeShift={activeShift}
          onStartShift={handleStartShift}
          onEndShift={handleEndShift}
          dataVersion={dataVersion}
        />

        <main className="container mx-auto px-4 py-8 flex-grow flex flex-col">
          {isSupabaseConfigured ? renderDashboard() : <SupabaseNotConfigured />}
        </main>
        
        <Footer />

        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
            <ScrollToTopButton />
            <button
              type="button"
              onClick={() => setIsUserGuideOpen(true)}
              aria-label={t.openUserGuideAria}
              title={t.howToUseThisApp}
              className="p-2 rounded-full bg-gradient-to-br from-[var(--gradient-from)] to-[var(--gradient-to)] text-white shadow-lg hover:shadow-xl transform-gpu transition-all duration-300 ease-in-out hover:scale-110"
            >
              <QuestionMarkCircleIcon size={20} />
            </button>
        </div>
        
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        <AccountModal isOpen={isAccountModalOpen} onClose={() => { setIsAccountModalOpen(false); if (session) getProfile(session.user); }} session={session} />
        <UserGuideModal isOpen={isUserGuideOpen} onClose={() => setIsUserGuideOpen(false)} />
        {isTimeEntryModalOpen && (
          // FIX: Corrected typo in variable name from isTimeEntry-modal-open to isTimeEntryModalOpen
          <TimeEntryModal isOpen={isTimeEntryModalOpen} onClose={() => setIsTimeEntryModalOpen(false)} onSave={handleSaveEntry} entry={editingEntry as TimeEntry | null} />
        )}
        {isNoteModalOpen && selectedDateForNote && (
          <DailyNoteModal 
              isOpen={isNoteModalOpen} 
              onClose={handleCloseNoteModal} 
              onSave={handleSaveNote} 
              onDelete={handleDeleteNote} 
              note={activeNote} 
              date={selectedDateForNote} 
              isSaving={isSavingNote} 
              error={noteModalError}
              readOnly={isNoteReadOnly}
          />
        )}
        {isManageEntriesModalOpen && (
          <ManageEntriesModal
            isOpen={isManageEntriesModalOpen}
            onClose={closeManageEntriesModal}
            session={session}
            onAddEntry={() => { closeManageEntriesModal(); openAddEntryModal(); }}
            onEditEntry={(entry) => { closeManageEntriesModal(); openEditEntryModal(entry); }}
          />
        )}
      </div>
    </SettingsContext.Provider>
  );
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AppContainer session={session} />
  );
}

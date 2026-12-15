import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Dumbbell,
  FileText,
  Flame,
  Footprints,
  History,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  OutdoorActivityType,
  WorkoutRoutine,
  WorkoutSessionLog,
} from '../types/health';
import { RoutineThumbnailArtwork } from './BrandLogo';
import { Exercise3DViewer, inferExerciseAnimKind } from './Exercise3DViewer';
import { OutdoorRunTracker } from './OutdoorRunTracker';
import { WorkoutSummaryAppleCard } from './WorkoutSummaryAppleCard';
import { formatStopwatchDuration } from '../utils/gpsMath';
import { playPhaseCue } from '../utils/audioCues';

interface RoutinesViewProps {
  routines: WorkoutRoutine[];
  sessions: WorkoutSessionLog[];
  userWeightKg: number;
  userHeightCm?: number;
  autoLaunchOutdoor?: OutdoorActivityType | null;
  onClearAutoLaunch?: () => void;
  onCompleteSession: (
    routineId: string,
    routineTitle: string,
    durationSec: number,
    caloriesBurned: number,
    extra?: Partial<WorkoutSessionLog>
  ) => WorkoutSessionLog;
  onToggleMyRoutine: (routineId: string) => void;
  onOpenKegelGuide: () => void;
  onExportPdf?: () => string | null;
  onLaunchSquatCamera?: () => void;
}

export function RoutinesView({
  routines,
  sessions,
  userWeightKg,
  userHeightCm,
  autoLaunchOutdoor,
  onClearAutoLaunch,
  onCompleteSession,
  onToggleMyRoutine,
  onOpenKegelGuide,
  onExportPdf,
  onLaunchSquatCamera,
}: RoutinesViewProps) {
  const [activeTab, setActiveTab] = useState<'my' | 'explore'>('my');
  const [selectedRoutine, setSelectedRoutine] = useState<WorkoutRoutine | null>(null);
  const [previewExerciseIdx, setPreviewExerciseIdx] = useState(0);
  const [showHistory, setShowHistory] = useState(false);

  const [runningRoutine, setRunningRoutine] = useState<WorkoutRoutine | null>(null);
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [totalElapsedSec, setTotalElapsedSec] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [muted, setMuted] = useState(false);

  const [outdoorActivity, setOutdoorActivity] = useState<OutdoorActivityType | null>(null);
  const [appleSummarySession, setAppleSummarySession] =
    useState<WorkoutSessionLog | null>(null);

  // Listen for flutter-back (iOS back swipe)
  useEffect(() => {
    const onBack = () => {
      if (appleSummarySession) setAppleSummarySession(null);
      else if (outdoorActivity) setOutdoorActivity(null);
      else if (runningRoutine) setRunningRoutine(null);
      else if (selectedRoutine) setSelectedRoutine(null);
      else if (showHistory) setShowHistory(false);
    };
    window.addEventListener('flutter-back', onBack);
    return () => window.removeEventListener('flutter-back', onBack);
  }, [appleSummarySession, outdoorActivity, runningRoutine, selectedRoutine, showHistory]);

  useEffect(() => {
    if (autoLaunchOutdoor) {
      setOutdoorActivity(autoLaunchOutdoor);
      onClearAutoLaunch?.();
    }
  }, [autoLaunchOutdoor, onClearAutoLaunch]);

  const visibleRoutines =
    activeTab === 'my' ? routines.filter((r) => r.inMyRoutines) : routines;

  const featured =
    visibleRoutines.find((r) => r.isFeatured) || visibleRoutines[0] || routines[0];
  const secondaryList = visibleRoutines.filter((r) => r.id !== featured?.id);

  const openRoutinePreview = (routine: WorkoutRoutine) => {
    setPreviewExerciseIdx(0);
    setSelectedRoutine(routine);
  };

  const startRoutine = (routine: WorkoutRoutine) => {
    if (routine.id === 'kegel-suelo-pelvico') {
      setSelectedRoutine(null);
      onOpenKegelGuide();
      return;
    }
    const first = routine.exercises[0];
    setSelectedRoutine(null);
    setRunningRoutine(routine);
    setExerciseIdx(0);
    setIsResting(false);
    setSecondsLeft(first ? first.durationSec : 45);
    setTotalElapsedSec(0);
    setIsPaused(false);
    playPhaseCue('exercise', muted);
  };

  useEffect(() => {
    if (!runningRoutine || isPaused) return;
    const timer = window.setInterval(() => {
      setTotalElapsedSec((t) => t + 1);
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        const currentEx = runningRoutine.exercises[exerciseIdx];
        if (!isResting && currentEx && currentEx.restSec > 0) {
          setIsResting(true);
          playPhaseCue('rest', muted);
          return currentEx.restSec;
        }
        if (exerciseIdx + 1 < runningRoutine.exercises.length) {
          const nextIdx = exerciseIdx + 1;
          setExerciseIdx(nextIdx);
          setIsResting(false);
          playPhaseCue('exercise', muted);
          return runningRoutine.exercises[nextIdx].durationSec;
        }
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [runningRoutine, isPaused, exerciseIdx, isResting, muted]);

  const handleFinishSession = () => {
    if (!runningRoutine) return;
    playPhaseCue('complete', muted);
    const recordedSec = Math.max(60, totalElapsedSec);
    onCompleteSession(
      runningRoutine.id,
      runningRoutine.title,
      recordedSec,
      runningRoutine.caloriesEstimate
    );
    setRunningRoutine(null);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const previewExercise =
    selectedRoutine?.exercises[previewExerciseIdx] || selectedRoutine?.exercises[0];
  const activeExercise = runningRoutine?.exercises[exerciseIdx];

  return (
    <div className="space-y-4 pb-6 apple-fade-in">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white">
            Rutinas
          </h1>
          <p className="text-[11px] text-[#8E9D93] font-medium">
            Entrenamientos guiados y fuerza
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onExportPdf && (
            <button
              type="button"
              onClick={() => onExportPdf()}
              aria-label="Exportar plan en PDF"
              className="apple-glass-pill min-h-[38px] px-3 rounded-2xl text-xs font-semibold text-[#D2DDD5] inline-flex items-center gap-1.5 cursor-pointer apple-press transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[#74D834]" />
              <span>PDF</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowHistory(true)}
            aria-label="Historial de sesiones"
            className="apple-glass-pill min-h-[38px] min-w-[38px] rounded-2xl flex items-center justify-center text-[#B8C4BC] hover:text-white cursor-pointer apple-press transition-all relative"
          >
            <History className="w-4 h-4 text-[#74D834]" />
            {sessions.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#74D834] text-[#081007] text-[9px] font-bold flex items-center justify-center">
                {sessions.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Segmented Pill Tabs: Mis Rutinas | Explorar */}
      <div className="p-1 rounded-2xl bg-black/40 border border-white/8 grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setActiveTab('my')}
          className={`min-h-[38px] rounded-xl text-xs font-bold transition-all cursor-pointer apple-press ${
            activeTab === 'my'
              ? 'bg-[#74D834] text-[#081007] shadow-md shadow-[#74D834]/20'
              : 'text-[#8E9D93] hover:text-white'
          }`}
        >
          Mis Rutinas
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('explore')}
          className={`min-h-[38px] rounded-xl text-xs font-bold transition-all cursor-pointer apple-press ${
            activeTab === 'explore'
              ? 'bg-[#74D834] text-[#081007] shadow-md shadow-[#74D834]/20'
              : 'text-[#8E9D93] hover:text-white'
          }`}
        >
          Explorar ({routines.length})
        </button>
      </div>

      {/* Apple Fitness GPS Outdoor Launcher Card */}
      <div className="rounded-[24px] bg-[#131A16] border border-white/8 p-4 overflow-hidden relative">
        {/* Green glow top-left accent */}
        <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#74D834]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-4 relative">
          <div className="w-11 h-11 rounded-2xl bg-[#74D834]/20 border border-[#74D834]/30 flex items-center justify-center text-[#74D834] shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-sm font-extrabold text-white">
              Carrera y Caminata GPS
            </h2>
            <p className="text-[11px] text-[#8E9D93]">
              Velocímetro y mapa satelital en vivo
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#74D834]/15 text-[#74D834] text-[9px] font-extrabold uppercase tracking-wider shrink-0">
            GPS
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 relative">
          <button
            type="button"
            onClick={() => setOutdoorActivity('Carrera al aire libre')}
            className="min-h-[48px] px-3.5 rounded-2xl bg-[#74D834] text-[#081007] font-display font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#82E63E] apple-press shadow-lg shadow-[#74D834]/25"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Iniciar Carrera</span>
          </button>
          <button
            type="button"
            onClick={() => setOutdoorActivity('Caminata al aire libre')}
            className="min-h-[48px] px-3.5 rounded-2xl bg-white/6 border border-white/10 text-white font-display font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-white/10 apple-press"
          >
            <Footprints className="w-3.5 h-3.5 text-[#74D834]" />
            <span>Caminar</span>
          </button>
        </div>
      </div>

      {/* Sentadillas con Cámara Card */}
      <div className="rounded-[24px] bg-[#131A16] border border-white/8 p-4 overflow-hidden relative">
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#74D834]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-4 relative">
          <div className="w-11 h-11 rounded-2xl bg-[#74D834]/20 border border-[#74D834]/30 flex items-center justify-center text-[#74D834] shrink-0">
            <Camera className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-sm font-extrabold text-white">Sentadillas con Cámara</h2>
            <p className="text-[11px] text-[#8E9D93]">Conteo automático en vivo · 100% privado</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#74D834]/15 text-[#74D834] text-[9px] font-extrabold uppercase tracking-wider shrink-0">Cámara</span>
        </div>
        <button
          type="button"
          onClick={onLaunchSquatCamera}
          className="w-full min-h-[48px] px-3.5 rounded-2xl bg-[#74D834] text-[#081007] font-display font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#82E63E] apple-press shadow-lg shadow-[#74D834]/25"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Iniciar Sentadillas</span>
        </button>
      </div>

      {/* Featured Apple Hero Routine Card */}
      {featured && (
        <div className="rounded-[28px] overflow-hidden relative bg-[#131A16] border border-white/8 shadow-xl shadow-black/40">
          {/* Full-bleed thumbnail */}
          <div className="relative">
            <RoutineThumbnailArtwork type={featured.thumbnailType} featured />
            {/* Gradient overlay so text is readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D0B]/95 via-[#0A0D0B]/30 to-transparent pointer-events-none" />
            {/* Badges */}
            <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#74D834] text-[#081007] text-[10px] font-extrabold uppercase tracking-wider">
              Destacado
            </div>
            <button
              type="button"
              onClick={() => openRoutinePreview(featured)}
              className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white inline-flex items-center gap-1 cursor-pointer hover:bg-black/80 apple-press"
            >
              <Sparkles className="w-3 h-3 text-[#74D834]" />
              Ver 3D
            </button>
            {/* Content overlaid on gradient */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h2 className="font-display text-xl font-extrabold text-white tracking-tight leading-tight">
                {featured.title}
              </h2>
              <p className="text-xs text-[#B0C0B6] mt-1 font-mono-nums flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {featured.durationMin} min
                </span>
                <span>·</span>
                <span>{featured.level}</span>
                <span>·</span>
                <span className="text-[#FF9F0A] inline-flex items-center gap-0.5">
                  <Flame className="w-3 h-3" />
                  {featured.caloriesEstimate} kcal
                </span>
              </p>
            </div>
          </div>
          {/* CTA below image */}
          <div className="p-3">
            <button
              type="button"
              onClick={() => startRoutine(featured)}
              className="w-full min-h-[50px] rounded-2xl font-display font-bold text-sm text-[#081007] bg-[#74D834] hover:bg-[#82E63E] apple-press flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#74D834]/25"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Comenzar entrenamiento</span>
            </button>
          </div>
        </div>
      )}

      {/* Secondary Routines List */}
      <div className="space-y-2.5 pt-1">
        <h3 className="font-display text-sm font-bold text-white px-1">
          {activeTab === 'my' ? 'Tus rutinas guardadas' : 'Catálogo de rutinas'}
        </h3>

        {visibleRoutines.length === 0 ? (
          <div className="apple-glass-card rounded-3xl p-8 text-center space-y-2">
            <Dumbbell className="w-8 h-8 text-[#74D834] mx-auto opacity-70" />
            <p className="text-sm font-semibold text-white">Sin rutinas en tu lista</p>
            <p className="text-xs text-[#8E9D93]">
              Toca "Explorar" para descubrir y añadir rutinas personalizadas.
            </p>
          </div>
        ) : (
          secondaryList.map((routine) => (
            <div
              key={routine.id}
              className="rounded-2xl bg-[#131A16] border border-white/8 overflow-hidden hover:border-white/15 transition-all group"
            >
              <button
                type="button"
                onClick={() => openRoutinePreview(routine)}
                className="flex items-center gap-3 w-full text-left cursor-pointer p-3"
              >
                {/* Thumbnail */}
                <div className="rounded-xl overflow-hidden shrink-0 w-16 h-16 group-hover:scale-105 transition-transform">
                  <RoutineThumbnailArtwork type={routine.thumbnailType} />
                </div>
                {/* Info */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-sm font-extrabold text-white leading-tight">
                    {routine.title}
                  </h3>
                  <p className="text-[11px] text-[#8E9D93] mt-0.5 font-mono-nums">
                    {routine.durationMin} min · {routine.exercises.length} ej. · {routine.level}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-1 text-[11px] text-[#FF9F0A] font-semibold">
                    <Flame className="w-3 h-3" />
                    {routine.caloriesEstimate} kcal
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#4A5A50] shrink-0 group-hover:text-[#74D834] transition-colors" />
              </button>

              {/* Bottom action bar */}
              <div className="flex items-center gap-2 px-3 pb-3">
                <button
                  type="button"
                  onClick={() => startRoutine(routine)}
                  className="flex-1 min-h-[36px] rounded-xl bg-[#74D834] text-[#081007] font-display font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#82E63E] apple-press"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Iniciar</span>
                </button>
                {activeTab === 'explore' && (
                  <button
                    type="button"
                    onClick={() => onToggleMyRoutine(routine.id)}
                    aria-label="Guardar en Mis Rutinas"
                    className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer apple-press transition-colors ${
                      routine.inMyRoutines
                        ? 'text-[#74D834] bg-[#74D834]/15 border border-[#74D834]/30'
                        : 'text-[#8E9D93] bg-white/6 border border-white/8 hover:text-white'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Routine Detail — Full-screen overlay, no nested scroll traps */}
      {selectedRoutine && (
        <div className="fixed inset-0 z-50 bg-[#070A08] flex flex-col animate-in slide-in-from-bottom duration-300">
          {/* Fixed header */}
          <div className="flex items-center gap-3 px-4 pt-safe-top pt-5 pb-3 border-b border-white/8 shrink-0 bg-[#070A08]">
            <button
              type="button"
              onClick={() => setSelectedRoutine(null)}
              className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#9AA89E] hover:text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-base font-extrabold text-white truncate">
                {selectedRoutine.title}
              </h2>
              <p className="text-[11px] text-[#8E9D93] truncate">
                {selectedRoutine.level} · {selectedRoutine.durationMin} min · {selectedRoutine.exercises.length} ejercicios
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FF9F0A]/15 text-[#FF9F0A] text-[10px] font-extrabold uppercase tracking-wide shrink-0 inline-flex items-center gap-1">
              <Flame className="w-3 h-3" />
              {selectedRoutine.caloriesEstimate} kcal
            </span>
          </div>

          {/* Scrollable body */}
          <div className="flex-1 overflow-y-auto">
            {/* 3D Viewer */}
            {previewExercise && (
              <div className="mx-4 mt-4 rounded-3xl overflow-hidden border border-white/10 bg-black/40">
                <Exercise3DViewer
                  exerciseName={previewExercise.name}
                  animKind={inferExerciseAnimKind(
                    previewExercise.id,
                    previewExercise.name,
                    previewExercise.animKind
                  )}
                  heightClass="h-56"
                />
                <div className="px-4 py-3 border-t border-white/8">
                  <p className="font-display text-sm font-bold text-white">
                    {previewExercise.name}
                  </p>
                  <p className="text-xs text-[#8E9D93] mt-0.5 leading-relaxed">
                    {previewExercise.instructions}
                  </p>
                </div>
              </div>
            )}

            {/* Exercise List — no height limit, everything visible */}
            <div className="px-4 mt-4 pb-4 space-y-2">
              <p className="text-xs font-bold text-[#8E9D93] uppercase tracking-wider px-1 pb-1">
                Ejercicios de la rutina
              </p>
              {selectedRoutine.exercises.map((ex, idx) => {
                const active = idx === previewExerciseIdx;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setPreviewExerciseIdx(idx)}
                    className={`w-full text-left rounded-2xl border transition-all cursor-pointer apple-press ${
                      active
                        ? 'bg-[#74D834]/15 border-[#74D834]/60'
                        : 'bg-white/3 border-white/6 hover:border-white/12'
                    }`}
                  >
                    <div className="flex items-center gap-3 p-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-display text-xs font-extrabold ${
                        active ? 'bg-[#74D834] text-[#081007]' : 'bg-white/8 text-[#8E9D93]'
                      }`}>
                        {idx + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-sm font-semibold text-white leading-tight">
                          {ex.name}
                        </p>
                        <p className="text-[11px] text-[#74D834] font-mono-nums mt-0.5">
                          {ex.sets}
                        </p>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 transition-colors ${active ? 'text-[#74D834]' : 'text-[#4A5A50]'}`} />
                    </div>
                    {active && (
                      <div className="px-3 pb-3">
                        <p className="text-xs text-[#B0C0B6] leading-relaxed bg-black/30 rounded-xl px-3 py-2">
                          {ex.instructions}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fixed bottom CTA — always visible */}
          <div className="px-4 pb-safe-bottom pb-6 pt-3 border-t border-white/8 bg-[#070A08]/95 backdrop-blur-xl shrink-0">
            <button
              type="button"
              onClick={() => startRoutine(selectedRoutine)}
              className="w-full min-h-[52px] rounded-2xl font-display font-bold text-base text-[#081007] bg-[#74D834] hover:bg-[#82E63E] apple-press cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#74D834]/30"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Comenzar entrenamiento</span>
            </button>
          </div>
        </div>
      )}

      {/* Active Workout Timer Modal with 3D Exercise Coach */}
      {runningRoutine && activeExercise && (
        <div className="fixed inset-0 z-50 bg-[#070A08]/95 backdrop-blur-xl flex items-center justify-center p-3 animate-in fade-in duration-200">
          <div className="apple-glass-elevated w-full max-w-md rounded-[32px] p-5 space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#74D834] font-bold uppercase tracking-wider">
                  {isResting ? 'Tiempo de descanso' : 'Ejercicio en curso'}
                </p>
                <h3 className="font-display text-base font-extrabold text-white">
                  {runningRoutine.title}
                </h3>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
                  className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#9AA89E] hover:text-white cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#74D834]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setRunningRoutine(null)}
                  aria-label="Cerrar entrenamiento"
                  className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#9AA89E] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40">
              <Exercise3DViewer
                exerciseName={activeExercise.name}
                animKind={inferExerciseAnimKind(
                  activeExercise.id,
                  activeExercise.name,
                  activeExercise.animKind
                )}
                isResting={isResting}
                heightClass="h-48"
              />
            </div>

            <div className="py-3 px-3 rounded-2xl bg-black/40 border border-white/8 flex flex-col items-center text-center">
              <span className="text-[11px] text-[#8E9D93] font-mono-nums">
                Ejercicio {exerciseIdx + 1} de {runningRoutine.exercises.length}
              </span>
              <span className="font-mono-nums text-4xl font-extrabold text-white mt-1">
                {formatTimer(secondsLeft)}
              </span>
              <p className="font-display text-sm font-bold text-[#74D834] mt-1.5">
                {isResting ? 'Respira profundo y prepárate' : activeExercise.name}
              </p>
              <p className="text-[11px] text-[#8E9D93] mt-1 leading-relaxed">
                {activeExercise.instructions}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-[#8E9D93]">
              <span className="inline-flex items-center gap-1 font-mono-nums">
                <Clock className="w-3.5 h-3.5" />
                Total: {formatTimer(totalElapsedSec)}
              </span>
              <span>{activeExercise.sets}</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsResting(false);
                  setSecondsLeft(activeExercise.durationSec || 45);
                }}
                className="min-h-[44px] rounded-xl apple-glass-pill text-xs font-semibold text-[#D2DDD5] flex items-center justify-center gap-1 cursor-pointer apple-press"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="min-h-[44px] rounded-xl bg-[#74D834] text-xs font-display font-bold text-[#081007] flex items-center justify-center gap-1 cursor-pointer apple-press shadow-md shadow-[#74D834]/20"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{isPaused ? 'Seguir' : 'Pausar'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (exerciseIdx + 1 < runningRoutine.exercises.length) {
                    const next = exerciseIdx + 1;
                    setExerciseIdx(next);
                    setIsResting(false);
                    setSecondsLeft(runningRoutine.exercises[next].durationSec);
                  } else {
                    handleFinishSession();
                  }
                }}
                className="min-h-[44px] rounded-xl apple-glass-pill text-xs font-semibold text-[#D2DDD5] flex items-center justify-center gap-1 cursor-pointer apple-press"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>Sig.</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleFinishSession}
              className="w-full min-h-[46px] rounded-2xl bg-white/8 hover:bg-white/15 text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer apple-press border border-white/10"
            >
              <CheckCircle2 className="w-4 h-4 text-[#74D834]" />
              <span>Finalizar y guardar sesión</span>
            </button>
          </div>
        </div>
      )}

      {/* Session History Modal */}
      {showHistory && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end justify-center p-3 sm:p-4 animate-in fade-in duration-200">
          <div className="apple-glass-elevated w-full max-w-md rounded-[32px] p-5 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Sesiones completadas
                </h3>
                <p className="text-[11px] text-[#8E9D93]">
                  Historial de entrenamientos
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#9AA89E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {sessions.length === 0 ? (
              <p className="text-xs text-[#8E9D93] py-6 text-center">
                Aún no has completado sesiones.
              </p>
            ) : (
              <div className="space-y-2">
                {sessions.map((s) => (
                  <div
                    key={s.id}
                    className="p-3 rounded-2xl apple-glass-pill flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold text-white truncate">
                        {s.activityType || s.routineTitle}
                      </p>
                      <p className="text-[11px] text-[#8E9D93] mt-0.5 font-mono-nums truncate">
                        {s.isOutdoor && typeof s.distanceMiles === 'number'
                          ? `${s.distanceMiles.toFixed(2)} MI · ${formatStopwatchDuration(
                              s.durationSec
                            )} · ${s.avgPaceText || ''}`
                          : `${s.completedAt} · ${Math.round(s.durationSec / 60)} min`}
                      </p>
                    </div>
                    {s.isOutdoor ? (
                      <button
                        type="button"
                        onClick={() => {
                          setShowHistory(false);
                          setAppleSummarySession(s);
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-[#74D834]/15 text-[#74D834] text-[11px] font-semibold shrink-0 cursor-pointer apple-press"
                      >
                        Ver mapa
                      </button>
                    ) : (
                      <span className="text-xs font-mono-nums font-semibold text-[#74D834] shrink-0">
                        {s.caloriesBurned} kcal
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Live Apple Fitness GPS Stopwatch */}
      {outdoorActivity && (
        <OutdoorRunTracker
          userWeightKg={userWeightKg}
          userHeightCm={userHeightCm}
          initialActivity={outdoorActivity}
          onClose={() => setOutdoorActivity(null)}
          onSaveSession={onCompleteSession}
          onSavedAndView={(saved) => {
            setOutdoorActivity(null);
            setAppleSummarySession(saved);
          }}
        />
      )}

      {/* Saved Apple Fitness Workout Detail Card */}
      {appleSummarySession && (
        <WorkoutSummaryAppleCard
          session={appleSummarySession}
          onClose={() => setAppleSummarySession(null)}
        />
      )}
    </div>
  );
}

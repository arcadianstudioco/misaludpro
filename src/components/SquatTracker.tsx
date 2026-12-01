/**
 * SquatTracker.tsx
 * Detector de sentadillas en tiempo real con MediaPipe Pose.
 * El video NUNCA sale del dispositivo — todo el procesamiento es local.
 */
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Camera,
  CameraOff,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FlipHorizontal,
  Info,
  Pause,
  Play,
  RefreshCcw,
  Settings2,
  Shield,
  Timer,
  X,
  Zap,
} from 'lucide-react';
import { UserProfile, WorkoutSessionLog } from '../types/health';
import { SquatRepData } from '../types/health';
import { playPhaseCue, unlockAudioContext } from '../utils/audioCues';

// ─── Tipos ────────────────────────────────────────────────────────────────────

type SquatState =
  | 'idle'       // Sin iniciar / pausa
  | 'standing'   // De pie (ángulo > umbral_top)
  | 'descending' // Bajando
  | 'depth'      // Profundidad alcanzada (ángulo < umbral_depth)
  | 'ascending'  // Subiendo
  | 'rest';      // Descanso entre series

interface SquatTrackerProps {
  profile: UserProfile;
  userWeightKg?: number;
  onFinish: (session: WorkoutSessionLog & { squatReps?: SquatRepData[] }) => void;
  onBack: () => void;
}

// ─── Constantes ───────────────────────────────────────────────────────────────

const MEDIAPIPE_WASM_CDN =
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm';
const POSE_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

const SQUAT_MET = 5.0; // MET para sentadillas

// Índices MediaPipe Pose Landmarker
const MP = {
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_HEEL: 29,
  RIGHT_HEEL: 30,
};

// ─── Helpers matemáticos ──────────────────────────────────────────────────────

function angleDeg(
  a: { x: number; y: number },
  b: { x: number; y: number },
  c: { x: number; y: number }
): number {
  const ba = { x: a.x - b.x, y: a.y - b.y };
  const bc = { x: c.x - b.x, y: c.y - b.y };
  const dot = ba.x * bc.x + ba.y * bc.y;
  const magBa = Math.hypot(ba.x, ba.y);
  const magBc = Math.hypot(bc.x, bc.y);
  if (magBa === 0 || magBc === 0) return 180;
  const cosA = Math.max(-1, Math.min(1, dot / (magBa * magBc)));
  return (Math.acos(cosA) * 180) / Math.PI;
}

function ema(prev: number, next: number, alpha: number): number {
  return alpha * next + (1 - alpha) * prev;
}

// ─── Pantalla de Consentimiento ───────────────────────────────────────────────

function CameraConsentScreen({ onAccept, onBack }: { onAccept: () => void; onBack: () => void }) {
  return (
    <div className="fixed inset-0 z-[120] bg-[#060B08] flex flex-col overflow-y-auto">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 pb-4"
        style={{ paddingTop: 'max(3.2rem, env(safe-area-inset-top, 20px))' }}
      >
        <button
          type="button"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-white/70 hover:bg-white/14 apple-press"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-display text-base font-extrabold text-white">Sentadillas con IA</h1>
      </div>

      {/* Hero */}
      <div className="mx-4 mb-6 rounded-[24px] bg-gradient-to-br from-[#131A16] to-[#0A0F0C] border border-white/8 p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-[#74D834]/15 border border-[#74D834]/30 flex items-center justify-center mx-auto mb-4">
          <Camera className="w-8 h-8 text-[#74D834]" />
        </div>
        <h2 className="font-display text-xl font-extrabold text-white mb-2">
          Cámara 100% privada
        </h2>
        <p className="text-sm text-[#8E9D93] leading-relaxed">
          Esta función usa la cámara de tu teléfono para contar repeticiones
          automáticamente. <span className="text-white font-semibold">El video nunca sale de tu dispositivo</span> — el análisis se hace en tiempo real sin enviar nada a servidores.
        </p>
      </div>

      {/* Info pills */}
      <div className="px-4 space-y-3 mb-6">
        {[
          { icon: Shield, label: 'Sin grabación', desc: 'Solo análisis en vivo, nada se guarda como video' },
          { icon: Zap, label: 'Totalmente offline', desc: 'El modelo de IA corre en tu teléfono, sin internet' },
          { icon: Camera, label: 'Coloca el celular', desc: '2–3 metros de distancia, cuerpo completo visible, buena luz' },
          { icon: Timer, label: 'Mantén la pantalla encendida', desc: 'La pantalla no se apaga mientras entrenas' },
        ].map(({ icon: Icon, label, desc }) => (
          <div key={label} className="flex items-start gap-3 bg-white/4 rounded-2xl p-3.5">
            <div className="w-8 h-8 rounded-xl bg-[#74D834]/15 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#74D834]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{label}</p>
              <p className="text-xs text-[#8E9D93] mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Aviso médico */}
      <div className="mx-4 mb-6 rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3.5 flex gap-3">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-300/90 leading-relaxed">
          Esta app no es un dispositivo médico ni reemplaza consejo médico
          profesional. Las calorías son estimadas.
        </p>
      </div>

      {/* CTA */}
      <div className="px-4 pb-10">
        <button
          type="button"
          onClick={onAccept}
          className="w-full min-h-[52px] rounded-2xl bg-[#74D834] text-[#081007] font-display font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer hover:bg-[#82E63E] apple-press shadow-lg shadow-[#74D834]/30"
        >
          <Camera className="w-5 h-5" />
          Iniciar Cámara
        </button>
      </div>
    </div>
  );
}

// ─── Panel de configuración ───────────────────────────────────────────────────

interface SquatSettings {
  targetDepthDeg: number; // profundidad objetivo (ángulo mínimo)
  targetReps: number;
  targetSets: number;
  restSec: number;
}

function SettingsPanel({
  settings,
  onChange,
  onClose,
}: {
  settings: SquatSettings;
  onChange: (s: SquatSettings) => void;
  onClose: () => void;
}) {
  const [local, setLocal] = useState(settings);
  const save = () => { onChange(local); onClose(); };

  const field = (
    label: string,
    key: keyof SquatSettings,
    min: number,
    max: number,
    step: number,
    unit: string
  ) => (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-[#8E9D93]">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setLocal(p => ({ ...p, [key]: Math.max(min, (p[key] as number) - step) }))}
          className="w-7 h-7 rounded-lg bg-white/8 flex items-center justify-center text-white hover:bg-white/14"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <span className="text-sm font-bold text-white w-16 text-center">
          {local[key]}{unit}
        </span>
        <button
          type="button"
          onClick={() => setLocal(p => ({ ...p, [key]: Math.min(max, (p[key] as number) + step) }))}
          className="w-7 h-7 rounded-lg bg-white/8 flex items-center justify-center text-white hover:bg-white/14"
        >
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="absolute inset-0 z-20 bg-black/70 backdrop-blur-md flex items-end">
      <div className="w-full bg-[#131A16] rounded-t-[28px] border-t border-white/10 p-6 space-y-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display font-extrabold text-white text-base">Configuración</h3>
          <button type="button" onClick={onClose} className="text-white/50 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        {field('Profundidad objetivo', 'targetDepthDeg', 70, 120, 5, '°')}
        {field('Reps por serie', 'targetReps', 5, 50, 1, '')}
        {field('Series', 'targetSets', 1, 10, 1, '')}
        {field('Descanso entre series', 'restSec', 15, 120, 15, 's')}
        <button
          type="button"
          onClick={save}
          className="w-full min-h-[46px] rounded-2xl bg-[#74D834] text-[#081007] font-display font-extrabold text-sm mt-2 cursor-pointer hover:bg-[#82E63E] apple-press"
        >
          Guardar
        </button>
      </div>
    </div>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

export function SquatTracker({ profile, userWeightKg, onFinish, onBack }: SquatTrackerProps) {
  // Consentimiento
  const [consentGiven, setConsentGiven] = useState(false);

  // MediaPipe state
  const [mpReady, setMpReady] = useState(false);
  const [mpError, setMpError] = useState<string | null>(null);
  const poseLandmarkerRef = useRef<unknown>(null);

  // Camera
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [cameraActive, setCameraActive] = useState(false);

  // Animation frame loop
  const rafRef = useRef<number>(0);
  const lastVideoTimeRef = useRef(-1);
  const frameCountRef = useRef(0);
  const lumaCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lowLightRef = useRef(false);

  // Squat state machine
  const [squatState, setSquatState] = useState<SquatState>('idle');
  const squatStateRef = useRef<SquatState>('idle');
  const setSquatStateSynced = useCallback((s: SquatState) => {
    squatStateRef.current = s;
    setSquatState(s);
  }, []);

  const [repCount, setRepCount] = useState(0);
  const repCountRef = useRef(0);
  const [currentSet, setCurrentSet] = useState(1);
  const currentSetRef = useRef(1);

  // Angle smoothing
  const smoothAngleRef = useRef(180);
  const [smoothAngle, setSmoothAngle] = useState(180);

  // Per-rep tracking
  const descentStartRef = useRef<number | null>(null);
  const depthStartRef = useRef<number | null>(null);
  const minAngleThisRepRef = useRef(180);
  const repsDataRef = useRef<SquatRepData[]>([]);

  // Warnings
  const [warning, setWarning] = useState<string | null>(null);
  const [goLower, setGoLower] = useState(false);

  // Timing
  const [elapsedSec, setElapsedSec] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const isRunningRef = useRef(false);

  // Rest timer
  const [restSecondsLeft, setRestSecondsLeft] = useState(0);
  const restIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Settings
  const [settings, setSettings] = useState<SquatSettings>({
    targetDepthDeg: 100,
    targetReps: 10,
    targetSets: 3,
    restSec: 60,
  });
  const settingsRef = useRef(settings);
  const [showSettings, setShowSettings] = useState(false);

  // WakeLock
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);

  // ─── MediaPipe init ────────────────────────────────────────────────────────

  useEffect(() => {
    if (!consentGiven) return;
    let cancelled = false;

    async function loadMediaPipe() {
      try {
        const vision = await import('@mediapipe/tasks-vision');
        const { PoseLandmarker, FilesetResolver } = vision;

        const filesetResolver = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_CDN);
        const landmarker = await PoseLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath: POSE_MODEL_URL,
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numPoses: 1,
          minPoseDetectionConfidence: 0.5,
          minPosePresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        if (!cancelled) {
          poseLandmarkerRef.current = landmarker;
          setMpReady(true);
        }
      } catch (e) {
        if (!cancelled) {
          console.error('MediaPipe init error:', e);
          setMpError('No se pudo cargar el detector de pose. Verifica tu conexión e intenta de nuevo.');
        }
      }
    }

    loadMediaPipe();
    return () => { cancelled = true; };
  }, [consentGiven]);

  // ─── Camera ───────────────────────────────────────────────────────────────

  const startCamera = useCallback(async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraActive(true);
      }
    } catch (e) {
      setMpError('No se pudo acceder a la cámara. Verifica los permisos.');
      console.error('Camera error:', e);
    }
  }, [facingMode]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
    cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    if (mpReady && consentGiven) {
      startCamera();
    }
    return () => { stopCamera(); };
  }, [mpReady, consentGiven, startCamera, stopCamera]);

  // ─── WakeLock ─────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!cameraActive) return;
    async function acquireWakeLock() {
      try {
        if ('wakeLock' in navigator) {
          wakeLockRef.current = await navigator.wakeLock.request('screen');
        }
      } catch (_) { /* silently ignore */ }
    }
    acquireWakeLock();
    return () => {
      wakeLockRef.current?.release().catch(() => {});
      wakeLockRef.current = null;
    };
  }, [cameraActive]);

  // ─── Flip camera ──────────────────────────────────────────────────────────

  const flipCamera = useCallback(() => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  }, []);

  useEffect(() => {
    if (cameraActive) startCamera();
  }, [facingMode]); // eslint-disable-line

  // ─── Elapsed timer ────────────────────────────────────────────────────────

  useEffect(() => {
    if (!isRunning) return;
    const iv = setInterval(() => {
      if (startTimeRef.current) {
        setElapsedSec(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }
    }, 1000);
    return () => clearInterval(iv);
  }, [isRunning]);

  // ─── Squat logic ──────────────────────────────────────────────────────────

  const processFrame = useCallback(() => {
    const lm = poseLandmarkerRef.current as {
      detectForVideo: (v: HTMLVideoElement, t: number) => { landmarks: { x: number; y: number; z: number; visibility: number }[][] };
    } | null;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!lm || !video || !canvas || video.paused || video.ended) {
      rafRef.current = requestAnimationFrame(processFrame);
      return;
    }

    const now = performance.now();
    if (video.currentTime === lastVideoTimeRef.current) {
      rafRef.current = requestAnimationFrame(processFrame);
      return;
    }
    lastVideoTimeRef.current = video.currentTime;

    const result = lm.detectForVideo(video, now);
    const ctx = canvas.getContext('2d');
    if (!ctx) { rafRef.current = requestAnimationFrame(processFrame); return; }

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    // ── Low-light check every 20 frames ──
    frameCountRef.current += 1;
    if (frameCountRef.current % 20 === 0) {
      try {
        if (!lumaCanvasRef.current) {
          lumaCanvasRef.current = document.createElement('canvas');
          lumaCanvasRef.current.width = 16;
          lumaCanvasRef.current.height = 12;
        }
        const lctx = lumaCanvasRef.current.getContext('2d', { willReadFrequently: true });
        if (lctx) {
          lctx.drawImage(video, 0, 0, 16, 12);
          const pixels = lctx.getImageData(0, 0, 16, 12).data;
          let sum = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            sum += 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
          }
          const avgLuma = sum / (16 * 12);
          lowLightRef.current = avgLuma < 42;
        }
      } catch {
        lowLightRef.current = false;
      }
    }

    // ── Draw skeleton ──
    if (result.landmarks.length > 0) {
      const pts = result.landmarks[0];

      // Draw connections
      const connections: [number, number][] = [
        [MP.LEFT_HIP, MP.LEFT_KNEE], [MP.LEFT_KNEE, MP.LEFT_ANKLE],
        [MP.RIGHT_HIP, MP.RIGHT_KNEE], [MP.RIGHT_KNEE, MP.RIGHT_ANKLE],
        [MP.LEFT_HIP, MP.RIGHT_HIP],
        [MP.LEFT_SHOULDER, MP.RIGHT_SHOULDER],
        [MP.LEFT_SHOULDER, MP.LEFT_HIP], [MP.RIGHT_SHOULDER, MP.RIGHT_HIP],
      ];

      ctx.strokeStyle = '#74D834';
      ctx.lineWidth = 3;
      for (const [a, b] of connections) {
        const pa = pts[a], pb = pts[b];
        if (pa && pb && (pa.visibility ?? 1) > 0.3 && (pb.visibility ?? 1) > 0.3) {
          ctx.beginPath();
          ctx.moveTo(pa.x * canvas.width, pa.y * canvas.height);
          ctx.lineTo(pb.x * canvas.width, pb.y * canvas.height);
          ctx.stroke();
        }
      }

      // Draw keypoints
      const keypoints = [MP.LEFT_HIP, MP.RIGHT_HIP, MP.LEFT_KNEE, MP.RIGHT_KNEE, MP.LEFT_ANKLE, MP.RIGHT_ANKLE, MP.LEFT_SHOULDER, MP.RIGHT_SHOULDER];
      for (const idx of keypoints) {
        const p = pts[idx];
        if (p && (p.visibility ?? 1) > 0.3) {
          ctx.beginPath();
          ctx.arc(p.x * canvas.width, p.y * canvas.height, 5, 0, 2 * Math.PI);
          ctx.fillStyle = idx === MP.LEFT_KNEE || idx === MP.RIGHT_KNEE ? '#FFFFFF' : '#74D834';
          ctx.fill();
        }
      }

      // ── Visibility & low-light check ──
      const criticalPoints = [MP.LEFT_HIP, MP.RIGHT_HIP, MP.LEFT_KNEE, MP.RIGHT_KNEE, MP.LEFT_ANKLE, MP.RIGHT_ANKLE];
      const minVis = Math.min(...criticalPoints.map(i => pts[i]?.visibility ?? 0));
      if (minVis < 0.5) {
        setWarning('Ajusta tu posición — cuerpo completo en cuadro');
        rafRef.current = requestAnimationFrame(processFrame);
        return;
      } else if (lowLightRef.current) {
        setWarning('Poca luz — mejora la iluminación para mejor detección');
      } else {
        setWarning(null);
      }

      // ── Angle calculation ──
      const lHip = pts[MP.LEFT_HIP], lKnee = pts[MP.LEFT_KNEE], lAnkle = pts[MP.LEFT_ANKLE];
      const rHip = pts[MP.RIGHT_HIP], rKnee = pts[MP.RIGHT_KNEE], rAnkle = pts[MP.RIGHT_ANKLE];

      const lAngle = angleDeg(lHip, lKnee, lAnkle);
      const rAngle = angleDeg(rHip, rKnee, rAnkle);
      const rawAngle = (lAngle + rAngle) / 2;

      smoothAngleRef.current = ema(smoothAngleRef.current, rawAngle, 0.3);
      const angle = smoothAngleRef.current;
      setSmoothAngle(Math.round(angle));

      // ── Form scoring helpers ──
      const lKneeCaving = lKnee.x > lAnkle.x + 0.03;
      const rKneeCaving = rKnee.x < rAnkle.x - 0.03;
      const lShoulder = pts[MP.LEFT_SHOULDER], rShoulder = pts[MP.RIGHT_SHOULDER];
      const shoulderMidY = (lShoulder.y + rShoulder.y) / 2;
      const hipMidY = (lHip.y + rHip.y) / 2;
      const hipMidX = (lHip.x + rHip.x) / 2;
      const shoulderMidX = (lShoulder.x + rShoulder.x) / 2;
      const torsoLeanDeg = Math.abs(
        (Math.atan2(shoulderMidY - hipMidY, shoulderMidX - hipMidX) * 180) / Math.PI
      );
      const kneesCaving = lKneeCaving || rKneeCaving;

      // ── State machine (only when running) ──
      if (isRunningRef.current && squatStateRef.current !== 'rest') {
        const cfg = settingsRef.current;
        const TOP_ANGLE = 160;
        const DEPTH_ANGLE = cfg.targetDepthDeg;

        switch (squatStateRef.current) {
          case 'standing':
            if (angle < TOP_ANGLE - 5) {
              descentStartRef.current = Date.now();
              minAngleThisRepRef.current = angle;
              setSquatStateSynced('descending');
            }
            break;

          case 'descending':
            minAngleThisRepRef.current = Math.min(minAngleThisRepRef.current, angle);
            if (angle < DEPTH_ANGLE) {
              depthStartRef.current = Date.now();
              setSquatStateSynced('depth');
              setGoLower(false);
            } else if (angle > minAngleThisRepRef.current + 12 && angle > DEPTH_ANGLE + 10) {
              // Started going up without reaching depth
              setGoLower(true);
              setSquatStateSynced('standing');
            }
            break;

          case 'depth':
            minAngleThisRepRef.current = Math.min(minAngleThisRepRef.current, angle);
            if (angle > DEPTH_ANGLE + 5) {
              setSquatStateSynced('ascending');
            }
            break;

          case 'ascending':
            if (angle >= TOP_ANGLE) {
              // ── Valid rep ──
              const descentDuration = depthStartRef.current && descentStartRef.current
                ? depthStartRef.current - descentStartRef.current
                : 0;
              const ascentDuration = depthStartRef.current
                ? Date.now() - depthStartRef.current
                : 0;

              const kneesPenalty = kneesCaving ? 20 : 0;
              const torsoPenalty = Math.min(30, Math.max(0, (torsoLeanDeg - 10) * 1.5));
              const formScore = Math.round(Math.max(0, 100 - kneesPenalty - torsoPenalty));

              const repData: SquatRepData = {
                repIndex: repsDataRef.current.length + 1,
                timestamp: new Date().toISOString(),
                minKneeAngleDeg: Math.round(minAngleThisRepRef.current),
                descentDurationMs: Math.round(descentDuration),
                ascentDurationMs: Math.round(ascentDuration),
                formScore,
                kneesCaving,
                torsoLeanDeg: Math.round(torsoLeanDeg),
              };
              repsDataRef.current = [...repsDataRef.current, repData];

              repCountRef.current += 1;
              setRepCount(repCountRef.current);
              setGoLower(false);

              const newRepCount = repCountRef.current;
              const targetReps = settingsRef.current.targetReps;

              if (newRepCount >= targetReps) {
                // Audio + vibration cue for completed set/workout
                try { playPhaseCue('complete'); } catch (_) {}

                // End of set
                const completedSet = currentSetRef.current;
                const totalSets = settingsRef.current.targetSets;

                if (completedSet >= totalSets) {
                  // All sets done — finish session
                  setIsRunning(false);
                  isRunningRef.current = false;
                  setSquatStateSynced('idle');
                  handleFinishSession();
                } else {
                  // Start rest
                  currentSetRef.current += 1;
                  setCurrentSet(currentSetRef.current);
                  repCountRef.current = 0;
                  setRepCount(0);
                  setSquatStateSynced('rest');
                  startRest();
                }
              } else {
                // Audio + vibration cue for valid rep
                try { playPhaseCue('exercise'); } catch (_) {}
                setSquatStateSynced('standing');
              }
            }
            break;

          case 'idle':
            if (angle < TOP_ANGLE - 5) {
              setSquatStateSynced('standing');
            }
            break;

          default:
            break;
        }
      }

      // If idle/standing, initialize state
      if (!isRunningRef.current && squatStateRef.current === 'idle') {
        // Keep showing skeleton
      }
    } else {
      setWarning('No se detecta el cuerpo — ajusta posición o mejora la luz');
    }

    rafRef.current = requestAnimationFrame(processFrame);
  }, []); // eslint-disable-line

  // Start frame loop once camera is active
  useEffect(() => {
    if (cameraActive && mpReady) {
      rafRef.current = requestAnimationFrame(processFrame);
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [cameraActive, mpReady, processFrame]);

  // ─── Rest timer ────────────────────────────────────────────────────────────

  const startRest = useCallback(() => {
    const dur = settingsRef.current.restSec;
    setRestSecondsLeft(dur);
    if (restIntervalRef.current) clearInterval(restIntervalRef.current);
    restIntervalRef.current = setInterval(() => {
      setRestSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(restIntervalRef.current!);
          restIntervalRef.current = null;
          setSquatStateSynced('standing');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [setSquatStateSynced]);

  // ─── Session start/stop ────────────────────────────────────────────────────

  const handleStart = useCallback(() => {
    unlockAudioContext();
    startTimeRef.current = Date.now();
    setElapsedSec(0);
    setIsRunning(true);
    isRunningRef.current = true;
    repCountRef.current = 0;
    setRepCount(0);
    currentSetRef.current = 1;
    setCurrentSet(1);
    repsDataRef.current = [];
    setSquatStateSynced('standing');
  }, [setSquatStateSynced]);

  const handlePause = useCallback(() => {
    setIsRunning(false);
    isRunningRef.current = false;
  }, []);

  const handleResume = useCallback(() => {
    setIsRunning(true);
    isRunningRef.current = true;
  }, []);

  const handleFinishSession = useCallback(() => {
    const durationSec = startTimeRef.current
      ? Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000))
      : elapsedSec;

    const weightKg = userWeightKg || profile.initialWeightKg || 70;
    const completedSets = currentSetRef.current;

    // Calorías estimadas = MET × peso(kg) × tiempo(horas)
    const durationHours = durationSec / 3600;
    const caloriesEstimated = Math.round(SQUAT_MET * weightKg * durationHours);

    const avgMinKneeAngle =
      repsDataRef.current.length > 0
        ? Math.round(
            repsDataRef.current.reduce((s, r) => s + r.minKneeAngleDeg, 0) /
              repsDataRef.current.length
          )
        : 0;

    const session: WorkoutSessionLog & { squatReps?: SquatRepData[] } = {
      id: `squat-${Date.now()}`,
      routineId: 'squat-camera',
      routineTitle: 'Sentadillas con Cámara',
      durationSec,
      caloriesBurned: caloriesEstimated,
      completedAt: new Date().toISOString(),
      isOutdoor: false,
      squatReps: repsDataRef.current,
      targetReps: settingsRef.current.targetReps,
      targetSets: settingsRef.current.targetSets,
      completedSets,
      avgMinKneeAngle,
      caloriesMethod: 'estimated',
      metValue: SQUAT_MET,
    };

    onFinish(session);
  }, [elapsedSec, profile, onFinish]);

  // ─── Settings sync ────────────────────────────────────────────────────────

  useEffect(() => { settingsRef.current = settings; }, [settings]);

  // ─── Format helpers ───────────────────────────────────────────────────────

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const stateLabel: Record<SquatState, string> = {
    idle: 'Listo',
    standing: 'De pie',
    descending: 'Bajando…',
    depth: '✓ Profundidad',
    ascending: 'Subiendo…',
    rest: `Descanso ${formatTime(restSecondsLeft)}`,
  };

  const stateColor: Record<SquatState, string> = {
    idle: 'text-white/50',
    standing: 'text-[#74D834]',
    descending: 'text-amber-400',
    depth: 'text-[#74D834]',
    ascending: 'text-sky-400',
    rest: 'text-purple-400',
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  if (!consentGiven) {
    return createPortal(
      <CameraConsentScreen
        onAccept={() => {
          unlockAudioContext();
          setConsentGiven(true);
        }}
        onBack={onBack}
      />,
      document.body
    );
  }

  return createPortal(
    <div className="fixed inset-0 z-[120] bg-black flex flex-col keep-dark">
      {/* Video + Canvas overlay */}
      <div className="relative flex-1 bg-black overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          playsInline
          muted
          autoPlay
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Top bar */}
        <div
          className="absolute top-0 left-0 right-0 flex items-center gap-3 px-4 pb-3 bg-gradient-to-b from-black/80 to-transparent z-10"
          style={{ paddingTop: 'max(3.2rem, env(safe-area-inset-top, 20px))' }}
        >
          <button
            type="button"
            onClick={() => { stopCamera(); onBack(); }}
            className="w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white/80 hover:bg-black/70"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1">
            <p className="text-xs font-bold text-white/90">Sentadillas con IA</p>
            <p className="text-xs text-white/50">{formatTime(elapsedSec)}</p>
          </div>
          <button
            type="button"
            onClick={flipCamera}
            className="w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white/80 hover:bg-black/70"
          >
            <FlipHorizontal className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowSettings(true)}
            className="w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white/80 hover:bg-black/70"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>

        {/* Loading / error overlay */}
        {!mpReady && !mpError && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-2 border-[#74D834] border-t-transparent rounded-full animate-spin" />
            <p className="text-white/70 text-sm">Cargando detector de pose…</p>
          </div>
        )}
        {mpError && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 px-8 text-center">
            <CameraOff className="w-12 h-12 text-red-400" />
            <p className="text-white text-sm">{mpError}</p>
            <button
              type="button"
              onClick={() => { setMpError(null); setConsentGiven(false); }}
              className="px-4 py-2 rounded-xl bg-[#74D834] text-[#081007] font-bold text-sm"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Warning overlay */}
        {warning && (
          <div className="absolute top-20 left-4 right-4 bg-amber-500/90 backdrop-blur rounded-2xl px-4 py-2.5 flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-900 shrink-0" />
            <p className="text-amber-900 text-xs font-semibold">{warning}</p>
          </div>
        )}

        {/* Go lower warning */}
        {goLower && !warning && (
          <div className="absolute top-20 left-4 right-4 bg-orange-500/90 backdrop-blur rounded-2xl px-4 py-2.5 text-center">
            <p className="text-white text-sm font-bold">¡Baja más! Profundidad objetivo: {settings.targetDepthDeg}°</p>
          </div>
        )}

        {/* Angle indicator (bottom-left) */}
        {cameraActive && mpReady && (
          <div className="absolute bottom-40 left-4 bg-black/70 backdrop-blur rounded-2xl px-4 py-3">
            <p className="text-xs text-white/50 mb-0.5">Ángulo rodilla</p>
            <p className="text-2xl font-display font-black text-[#74D834]">{smoothAngle}°</p>
            <p className={`text-xs font-semibold mt-0.5 ${stateColor[squatState]}`}>
              {stateLabel[squatState]}
            </p>
          </div>
        )}
      </div>

      {/* Bottom HUD */}
      <div className="bg-[#060B08] border-t border-white/8 px-4 py-4 pb-safe-bottom">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: 'Reps', value: repCount, target: settings.targetReps },
            { label: 'Serie', value: currentSet, target: settings.targetSets },
            { label: 'Tiempo', value: formatTime(elapsedSec), target: null },
          ].map(({ label, value, target }) => (
            <div key={label} className="bg-white/4 rounded-2xl p-3 text-center">
              <p className="text-xs text-[#8E9D93] mb-0.5">{label}</p>
              <p className="text-xl font-display font-black text-white">
                {value}
                {target !== null && (
                  <span className="text-xs text-white/30 font-normal">/{target}</span>
                )}
              </p>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-3">
          {!isRunning ? (
            <button
              type="button"
              onClick={elapsedSec > 0 && repCount === 0 ? handleResume : handleStart}
              disabled={!cameraActive || !mpReady}
              className="flex-1 min-h-[48px] rounded-2xl bg-[#74D834] text-[#081007] font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-[#82E63E] apple-press disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4 fill-current" />
              {elapsedSec > 0 && squatState !== 'idle' ? 'Reanudar' : 'Iniciar'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="flex-1 min-h-[48px] rounded-2xl bg-white/8 border border-white/10 text-white font-display font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-white/14 apple-press"
            >
              <Pause className="w-4 h-4" />
              Pausar
            </button>
          )}

          {elapsedSec > 0 && (
            <button
              type="button"
              onClick={handleFinishSession}
              className="flex-1 min-h-[48px] rounded-2xl bg-white/8 border border-white/10 text-white font-display font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-white/14 apple-press"
            >
              <CheckCircle2 className="w-4 h-4 text-[#74D834]" />
              Terminar
            </button>
          )}

          {elapsedSec === 0 && (
            <button
              type="button"
              onClick={() => { stopCamera(); onBack(); }}
              className="w-12 min-h-[48px] rounded-2xl bg-white/4 border border-white/8 text-white/50 flex items-center justify-center cursor-pointer hover:bg-white/8"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Rest overlay */}
        {squatState === 'rest' && (
          <div className="mt-3 rounded-2xl bg-purple-900/40 border border-purple-500/30 p-3 text-center">
            <p className="text-purple-300 text-xs font-semibold mb-0.5">Descanso</p>
            <p className="text-purple-100 text-2xl font-display font-black">{formatTime(restSecondsLeft)}</p>
            <button
              type="button"
              onClick={() => {
                if (restIntervalRef.current) clearInterval(restIntervalRef.current);
                setRestSecondsLeft(0);
                setSquatStateSynced('standing');
              }}
              className="mt-2 text-xs text-purple-300 underline"
            >
              Saltar descanso
            </button>
          </div>
        )}

        {/* Rep feed (last 3) */}
        {repsDataRef.current.length > 0 && (
          <div className="mt-3 flex gap-2 overflow-hidden">
            {repsDataRef.current.slice(-3).reverse().map((r, i) => (
              <div key={r.repIndex} className={`flex-1 rounded-xl bg-white/4 p-2 text-center ${i === 0 ? 'ring-1 ring-[#74D834]/40' : ''}`}>
                <p className="text-[9px] text-white/40">Rep #{r.repIndex}</p>
                <p className="text-sm font-bold text-[#74D834]">{r.minKneeAngleDeg}°</p>
                <p className="text-[9px] text-white/40">Forma {r.formScore}%</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Settings panel */}
      {showSettings && (
        <SettingsPanel
          settings={settings}
          onChange={s => setSettings(s)}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>,
    document.body
  );
}

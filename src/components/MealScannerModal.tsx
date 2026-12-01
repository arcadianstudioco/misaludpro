/**
 * MealScannerModal.tsx
 * Escáner de comidas en tiempo real con cámara (getUserMedia) + Groq Vision / ai-health.
 * Flujo basado en cal_scanner: captura -> análisis IA real -> resultado editable -> guardar comida.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Camera,
  CameraOff,
  Check,
  FlipHorizontal,
  Image as ImageIcon,
  KeyRound,
  Loader2,
  RefreshCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { MealSlot } from '../types/health';
import {
  analyzeMealPhoto,
  getGroqApiKey,
  MealPhotoAnalysis,
  setGroqApiKey,
} from '../services/aiClient';

interface MealScannerModalProps {
  initialSlot: MealSlot;
  onSaveMeal: (meal: {
    name: string;
    slot: MealSlot;
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
  }) => void;
  onClose: () => void;
}

const SLOTS: MealSlot[] = ['Desayuno', 'Almuerzo', 'Cena', 'Snack'];

export function MealScannerModal({
  initialSlot,
  onSaveMeal,
  onClose,
}: MealScannerModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Captured image + scan state
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [needsApiKey, setNeedsApiKey] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [groqInput, setGroqInput] = useState(() => getGroqApiKey());

  // Editable result (scan_result_screen)
  const [result, setResult] = useState<MealPhotoAnalysis | null>(null);
  const [slot, setSlot] = useState<MealSlot>(initialSlot);
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('0');
  const [proteinG, setProteinG] = useState('0');
  const [carbsG, setCarbsG] = useState('0');
  const [fatG, setFatG] = useState('0');

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  }, []);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraReady(true);
      }
    } catch (err) {
      setCameraReady(false);
      setCameraError(
        err instanceof Error
          ? 'No se pudo abrir la cámara. Verifica permisos o sube una foto desde tu galería.'
          : 'Cámara no disponible.'
      );
    }
  }, [facingMode]);

  useEffect(() => {
    if (!capturedUrl) {
      void startCamera();
    }
    return () => {
      stopCamera();
    };
  }, [capturedUrl, startCamera, stopCamera]);

  // Escuchar botón atrás de Flutter
  useEffect(() => {
    const onBack = () => {
      if (showKeyModal) {
        setShowKeyModal(false);
      } else {
        stopCamera();
        onClose();
      }
    };
    window.addEventListener('flutter-back', onBack);
    return () => window.removeEventListener('flutter-back', onBack);
  }, [onClose, showKeyModal, stopCamera]);

  const runAnalysis = useCallback(async (file: File) => {
    setScanning(true);
    setScanError(null);
    setNeedsApiKey(false);
    setResult(null);

    try {
      const analysis = await analyzeMealPhoto(file);
      setResult(analysis);
      setName(analysis.name);
      setCalories(String(analysis.calories));
      setProteinG(String(analysis.proteinG));
      setCarbsG(String(analysis.carbsG));
      setFatG(String(analysis.fatG));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo analizar la imagen.';
      if (msg.startsWith('MISSING_AI_KEY_OR_CLOUD:')) {
        setNeedsApiKey(true);
        setScanError(msg.replace('MISSING_AI_KEY_OR_CLOUD:', '').trim());
      } else {
        setScanError(msg);
      }
    } finally {
      setScanning(false);
    }
  }, []);

  const handleCapture = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCamera();
    setCapturedUrl(dataUrl);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `meal-${Date.now()}.jpg`, { type: 'image/jpeg' });
        setCapturedFile(file);
        void runAnalysis(file);
      },
      'image/jpeg',
      0.85
    );
  }, [runAnalysis, stopCamera]);

  const handlePickGallery = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    stopCamera();
    const preview = URL.createObjectURL(file);
    setCapturedUrl(preview);
    setCapturedFile(file);
    void runAnalysis(file);
  };

  const handleRetake = () => {
    if (capturedUrl && capturedUrl.startsWith('blob:')) {
      URL.revokeObjectURL(capturedUrl);
    }
    setCapturedUrl(null);
    setCapturedFile(null);
    setResult(null);
    setScanError(null);
    setNeedsApiKey(false);
  };

  const handleSaveKeyAndRetry = (e: React.FormEvent) => {
    e.preventDefault();
    setGroqApiKey(groqInput);
    setShowKeyModal(false);
    if (capturedFile) {
      void runAnalysis(capturedFile);
    }
  };

  const handleConfirmMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveMeal({
      name: name.trim(),
      slot,
      calories: Math.max(0, Math.round(Number(calories) || 0)),
      proteinG: Math.max(0, Math.round(Number(proteinG) || 0)),
      carbsG: Math.max(0, Math.round(Number(carbsG) || 0)),
      fatG: Math.max(0, Math.round(Number(fatG) || 0)),
    });
    stopCamera();
    onClose();
  };

  // ── VISTA 1: CÁMARA EN VIVO ────────────────────────────────────────────────
  if (!capturedUrl) {
    return createPortal(
      <div className="fixed inset-0 z-[120] bg-black flex flex-col keep-dark">
        <div className="relative flex-1 bg-black overflow-hidden">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            playsInline
            muted
            autoPlay
          />

          {/* Header */}
          <div
            className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pb-3 bg-gradient-to-b from-black/80 to-transparent z-10"
            style={{ paddingTop: 'max(3.2rem, env(safe-area-inset-top, 20px))' }}
          >
            <button
              type="button"
              onClick={() => {
                stopCamera();
                onClose();
              }}
              className="w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white hover:bg-black/70 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="text-center">
              <p className="text-xs font-bold text-white">Escáner Cal AI</p>
              <p className="text-[10px] text-white/60">Enfoca tu plato con buena luz</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowKeyModal(true)}
                title="Configurar clave Groq Vision"
                className="w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white/80 hover:bg-black/70 cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'))
                }
                className="w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white/80 hover:bg-black/70 cursor-pointer"
              >
                <FlipHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Marco guía estilo cal_scanner */}
          {cameraReady && !cameraError && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-8">
              <div className="w-full max-w-xs aspect-square relative">
                <span className="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 border-[#74D834] rounded-tl-2xl" />
                <span className="absolute top-0 right-0 w-8 h-8 border-t-3 border-r-3 border-[#74D834] rounded-tr-2xl" />
                <span className="absolute bottom-0 left-0 w-8 h-8 border-b-3 border-l-3 border-[#74D834] rounded-bl-2xl" />
                <span className="absolute bottom-0 right-0 w-8 h-8 border-b-3 border-r-3 border-[#74D834] rounded-br-2xl" />
              </div>
            </div>
          )}

          {/* Error de cámara */}
          {cameraError && (
            <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center gap-4 px-8 text-center">
              <CameraOff className="w-12 h-12 text-[#8E9D93]" />
              <p className="text-sm text-white/85">{cameraError}</p>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => void startCamera()}
                  className="px-4 py-2.5 rounded-2xl bg-white/10 text-white text-xs font-semibold cursor-pointer"
                >
                  Reintentar cámara
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2.5 rounded-2xl bg-[#74D834] text-[#081007] text-xs font-bold cursor-pointer"
                >
                  Elegir foto
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Controles inferiores */}
        <div
          className="bg-[#060B08] border-t border-white/10 px-6 py-5 flex items-center justify-between"
          style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 16px))' }}
        >
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-12 h-12 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center text-white hover:bg-white/14 cursor-pointer"
            title="Subir desde galería"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <button
            type="button"
            disabled={!cameraReady}
            onClick={handleCapture}
            className="w-18 h-18 rounded-full bg-white p-1.5 flex items-center justify-center shadow-lg shadow-black/40 cursor-pointer disabled:opacity-40 active:scale-95 transition-transform"
            aria-label="Tomar foto del plato"
          >
            <span className="w-full h-full rounded-full bg-[#74D834] flex items-center justify-center text-[#081007]">
              <Camera className="w-7 h-7" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="w-12 h-12 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center text-white/70 hover:bg-white/14 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePickGallery}
          className="hidden"
        />

        {showKeyModal && (
          <GroqKeySheet
            value={groqInput}
            onChange={setGroqInput}
            onSave={handleSaveKeyAndRetry}
            onClose={() => setShowKeyModal(false)}
          />
        )}
      </div>,
      document.body
    );
  }

  // ── VISTA 2: ANALIZANDO / RESULTADO (scan_result_screen) ───────────────────
  return createPortal(
    <div className="fixed inset-0 z-[120] bg-[#0A0D0B] flex flex-col overflow-y-auto">
      {/* Header */}
      <div
        className="px-4 pb-3 flex items-center justify-between border-b border-white/8 sticky top-0 bg-[#0A0D0B]/95 backdrop-blur-md z-10"
        style={{ paddingTop: 'max(3.2rem, env(safe-area-inset-top, 20px))' }}
      >
        <button
          type="button"
          onClick={handleRetake}
          className="px-3 py-1.5 rounded-full bg-white/8 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCcw className="w-3.5 h-3.5" />
          <span>Otra foto</span>
        </button>

        <h2 className="font-display text-sm font-bold text-white">Resultado del escaneo</h2>

        <button
          type="button"
          onClick={() => {
            stopCamera();
            onClose();
          }}
          className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-white/70 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-4 pb-10 max-w-lg mx-auto w-full">
        {/* Foto capturada */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] bg-black">
          <img
            src={capturedUrl}
            alt="Plato capturado"
            className="w-full h-full object-cover"
          />
          {scanning && (
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-center px-6">
              <Loader2 className="w-9 h-9 text-[#74D834] animate-spin" />
              <div>
                <p className="font-display text-base font-bold text-white">
                  Analizando tu comida...
                </p>
                <p className="text-xs text-[#8E9D93] mt-0.5">
                  Identificando ingredientes y estimando calorías
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Error o falta de clave API */}
        {scanError && !scanning && (
          <div className="rounded-3xl bg-[#131A16] border border-amber-500/30 p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <KeyRound className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-bold text-white">
                  {needsApiKey
                    ? 'Activa el análisis visual con Groq (gratis)'
                    : 'No se pudo completar el análisis'}
                </p>
                <p className="text-[11px] text-[#8E9D93] leading-relaxed">{scanError}</p>
              </div>
            </div>

            {needsApiKey ? (
              <form onSubmit={handleSaveKeyAndRetry} className="space-y-2.5">
                <input
                  type="password"
                  value={groqInput}
                  onChange={(e) => setGroqInput(e.target.value)}
                  placeholder="Pega tu GROQ API Key (gsk_...)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/6 border border-white/12 text-xs text-white outline-none focus:border-[#74D834]"
                />
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="https://console.groq.com/keys"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-[#74D834] underline"
                  >
                    Obtener clave gratis en console.groq.com
                  </a>
                  <button
                    type="submit"
                    disabled={!groqInput.trim()}
                    className="px-4 py-2 rounded-xl bg-[#74D834] text-[#081007] text-xs font-bold cursor-pointer disabled:opacity-40"
                  >
                    Guardar y analizar
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => capturedFile && void runAnalysis(capturedFile)}
                  className="px-4 py-2 rounded-xl bg-[#74D834] text-[#081007] text-xs font-bold cursor-pointer"
                >
                  Reintentar análisis
                </button>
                <button
                  type="button"
                  onClick={() => setShowKeyModal(true)}
                  className="px-4 py-2 rounded-xl bg-white/8 text-white text-xs font-semibold cursor-pointer"
                >
                  Configurar Groq Key
                </button>
              </div>
            )}
          </div>
        )}

        {/* Resultado editable (cuando ya analizó) */}
        {result && !scanning && (
          <form onSubmit={handleConfirmMeal} className="space-y-4">
            <div className="rounded-3xl bg-[#131A16] border border-white/8 p-4 space-y-3">
              <div className="flex items-center gap-2 text-[#74D834] text-[11px] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {result.portion} · {result.confidenceNote}
                </span>
              </div>

              <div>
                <label className="text-[11px] text-[#8E9D93] block mb-1">
                  Nombre del plato
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-white/6 border border-white/10 text-sm font-bold text-white outline-none focus:border-[#74D834]"
                />
              </div>

              {/* Selector de momento */}
              <div className="flex gap-1.5">
                {SLOTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`flex-1 py-2 rounded-xl text-[11px] font-semibold cursor-pointer transition-colors ${
                      slot === s
                        ? 'bg-[#74D834] text-[#081007]'
                        : 'bg-white/6 text-[#8E9D93]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Calorías y Macros editables */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-2xl bg-white/5 p-3">
                  <span className="text-[10px] font-semibold text-white/75 block">
                    Calorías estimadas (kcal)
                  </span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    className="w-full bg-transparent font-mono-nums text-lg font-extrabold text-[#74D834] outline-none mt-0.5"
                  />
                </div>

                <div className="rounded-2xl bg-white/5 p-3">
                  <span className="text-[10px] font-semibold text-[#3FC8FF] block">
                    Proteínas (g)
                  </span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={proteinG}
                    onChange={(e) => setProteinG(e.target.value)}
                    className="w-full bg-transparent font-mono-nums text-lg font-extrabold text-white outline-none mt-0.5"
                  />
                </div>

                <div className="rounded-2xl bg-white/5 p-3">
                  <span className="text-[10px] font-semibold text-[#FACC15] block">
                    Carbohidratos (g)
                  </span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={carbsG}
                    onChange={(e) => setCarbsG(e.target.value)}
                    className="w-full bg-transparent font-mono-nums text-lg font-extrabold text-white outline-none mt-0.5"
                  />
                </div>

                <div className="rounded-2xl bg-white/5 p-3">
                  <span className="text-[10px] font-semibold text-[#FF453A] block">
                    Grasas (g)
                  </span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={fatG}
                    onChange={(e) => setFatG(e.target.value)}
                    className="w-full bg-transparent font-mono-nums text-lg font-extrabold text-white outline-none mt-0.5"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] rounded-2xl bg-[#74D834] text-[#081007] font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-[#82E63E] apple-press shadow-lg shadow-[#74D834]/25"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Guardar en {slot} ({Math.round(Number(calories) || 0)} kcal)</span>
            </button>
          </form>
        )}
      </div>

      {showKeyModal && (
        <GroqKeySheet
          value={groqInput}
          onChange={setGroqInput}
          onSave={handleSaveKeyAndRetry}
          onClose={() => setShowKeyModal(false)}
        />
      )}
    </div>,
    document.body
  );
}

function GroqKeySheet({
  value,
  onChange,
  onSave,
  onClose,
}: {
  value: string;
  onChange: (v: string) => void;
  onSave: (e: React.FormEvent) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
      <form
        onSubmit={onSave}
        className="w-full max-w-md rounded-3xl bg-[#131A16] border border-white/12 p-5 space-y-3"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-white">
            Clave Groq Vision (Llama 4 Scout)
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-[#8E9D93] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-[#8E9D93] leading-relaxed">
          Se guarda únicamente en tu dispositivo para analizar fotos de comida con el modelo de
          visión de Groq, igual que Cal Scanner.
        </p>
        <input
          type="password"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="gsk_..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white/6 border border-white/12 text-xs text-white outline-none focus:border-[#74D834]"
        />
        <div className="flex items-center justify-between pt-1">
          <a
            href="https://console.groq.com/keys"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-[#74D834] underline"
          >
            Crear clave gratis
          </a>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#74D834] text-[#081007] text-xs font-bold cursor-pointer"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}

import { getSavedSupabaseConfig, getSupabaseClient } from './supabaseClient';
import { isAppOnline } from './localPersistence';

export interface MealPhotoAnalysis {
  name: string;
  portion: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  confidenceNote: string;
}

export interface ProgressDiagnosis {
  status: 'on_track' | 'plateau' | 'attention';
  headline: string;
  diagnosis: string;
  actionStep: string;
}

export interface ProgressSummaryInput {
  goal: string;
  currentWeightKg: number;
  targetWeightKg: number;
  weightDeltaKg: number;
  waistLatestCm: number;
  avgDailyCalories: number;
  calorieTargetRange: string;
  workoutsLast14d: number;
  avgSleepHours: number;
  avgWaterLiters: number;
  measurementsCount: number;
}

/**
 * Compresses an image File on an offscreen canvas to a compact JPEG base64 string
 * so mobile camera photos upload quickly to the Edge Function.
 */
export async function compressImageToBase64(
  file: File,
  maxDimension = 1024,
  quality = 0.82
): Promise<{ base64: string; mimeType: string }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('No se pudo leer la imagen.'));
    reader.onerror = () => reject(new Error('Error al leer el archivo de imagen.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Formato de imagen no compatible.'));
    el.src = dataUrl;
  });

  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo procesar la imagen.');

  ctx.drawImage(img, 0, 0, width, height);
  const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
  const base64 = compressedDataUrl.split(',')[1] || '';
  return { base64, mimeType: 'image/jpeg' };
}

async function invokeAiHealth<T>(
  action: string,
  payload: Record<string, unknown>
): Promise<T> {
  if (!isAppOnline()) {
    throw new Error('Necesitas conexión a internet para usar el análisis con IA.');
  }

  const { url, anonKey } = getSavedSupabaseConfig();
  if (!url || !anonKey) {
    throw new Error('Servicio en la nube no configurado.');
  }

  const client = getSupabaseClient();
  let token = anonKey;
  if (client) {
    try {
      const { data } = await client.auth.getSession();
      if (data.session?.access_token) {
        token = data.session.access_token;
      }
    } catch {
      // Fallback to anonKey
    }
  }

  const res = await fetch(`${url}/functions/v1/ai-health`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: anonKey,
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ action, payload }),
  });

  const json = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    data?: T;
    error?: string;
  };

  if (!res.ok || !json.ok || !json.data) {
    throw new Error(json.error || `Error al consultar IA (${res.status})`);
  }

  return json.data;
}

const GROQ_KEY_STORAGE = 'misalud_groq_api_key';
const GROQ_VISION_MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';

export function getGroqApiKey(): string {
  try {
    const stored = localStorage.getItem(GROQ_KEY_STORAGE)?.trim();
    if (stored) return stored;
  } catch {
    // ignore storage errors
  }
  const envKey = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_GROQ_API_KEY;
  return envKey?.trim() || '';
}

export function setGroqApiKey(key: string): void {
  try {
    const clean = key.trim();
    if (clean) localStorage.setItem(GROQ_KEY_STORAGE, clean);
    else localStorage.removeItem(GROQ_KEY_STORAGE);
  } catch {
    // ignore storage errors
  }
}

async function analyzeWithGroqVision(
  base64: string,
  mimeType: string,
  apiKey: string
): Promise<MealPhotoAnalysis> {
  if (!isAppOnline()) {
    throw new Error('Necesitas conexión a internet para analizar la comida con IA.');
  }

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: GROQ_VISION_MODEL,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64}` },
            },
            {
              type: 'text',
              text:
                'Analiza esta imagen e identifica el plato o alimento. ' +
                'Estima calorías totales (kcal), proteínas (g), carbohidratos (g), grasas (g) y porción aproximada en español. ' +
                'Devuelve ÚNICAMENTE JSON válido sin markdown ni texto adicional con este formato exacto: ' +
                '{"name": "nombre corto en español", "portion": "ej. 1 plato mediano (~350 g)", "calories": 400, "protein": 25, "carbs": 45, "fat": 12, "confidenceNote": "nota breve en español"}',
            },
          ],
        },
      ],
      max_tokens: 260,
      temperature: 0.2,
    }),
  });

  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    if (res.status === 401) {
      throw new Error('La clave de Groq API no es válida o expiró.');
    }
    throw new Error(`Error de Groq Vision (${res.status}): ${errBody.slice(0, 140)}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const output = data?.choices?.[0]?.message?.content;
  if (!output || typeof output !== 'string') {
    throw new Error('La IA no devolvió respuesta para esta imagen.');
  }

  const match = output.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error('La IA no devolvió un formato JSON válido.');
  }

  const parsed = JSON.parse(match[0]) as Record<string, unknown>;
  const name = String(parsed.name || '').trim();
  if (!name) {
    throw new Error('No se pudo identificar el alimento en la foto.');
  }

  return {
    name,
    portion: String(parsed.portion || '1 porción estimada'),
    calories: Math.max(0, Math.round(Number(parsed.calories) || 0)),
    proteinG: Math.max(0, Math.round(Number(parsed.proteinG ?? parsed.protein) || 0)),
    carbsG: Math.max(0, Math.round(Number(parsed.carbsG ?? parsed.carbs) || 0)),
    fatG: Math.max(0, Math.round(Number(parsed.fatG ?? parsed.fat) || 0)),
    confidenceNote: String(
      parsed.confidenceNote || 'Escaneo real con Groq Vision (Llama 4 Scout)'
    ),
  };
}

export async function analyzeMealPhoto(file: File): Promise<MealPhotoAnalysis> {
  const { base64, mimeType } = await compressImageToBase64(file);
  const groqKey = getGroqApiKey();

  // 1) Si el usuario configuró su Groq API Key (como en cal_scanner), úsala primero
  if (groqKey) {
    return analyzeWithGroqVision(base64, mimeType, groqKey);
  }

  // 2) Intentar con Supabase Edge Function (ai-health)
  try {
    const raw = await invokeAiHealth<Partial<MealPhotoAnalysis>>('meal_photo', {
      imageBase64: base64,
      mimeType,
    });

    if (raw && raw.name) {
      return {
        name: String(raw.name),
        portion: String(raw.portion || '1 porción'),
        calories: Math.max(0, Math.round(Number(raw.calories) || 0)),
        proteinG: Math.max(0, Math.round(Number(raw.proteinG) || 0)),
        carbsG: Math.max(0, Math.round(Number(raw.carbsG) || 0)),
        fatG: Math.max(0, Math.round(Number(raw.fatG) || 0)),
        confidenceNote: String(raw.confidenceNote || 'Escaneo visual con IA completado'),
      };
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'No se pudo analizar la imagen.';
    throw new Error(
      `MISSING_AI_KEY_OR_CLOUD:${msg}`
    );
  }

  throw new Error('MISSING_AI_KEY_OR_CLOUD:No se recibió respuesta de análisis.');
}

export async function analyzeProgressDiagnosis(
  summary: ProgressSummaryInput
): Promise<ProgressDiagnosis> {
  const raw = await invokeAiHealth<Partial<ProgressDiagnosis>>(
    'progress_diagnosis',
    summary as unknown as Record<string, unknown>
  );

  const status =
    raw.status === 'plateau' || raw.status === 'attention' ? raw.status : 'on_track';

  return {
    status,
    headline: String(raw.headline || 'Resumen de progreso'),
    diagnosis: String(raw.diagnosis || 'Análisis completado con tus registros recientes.'),
    actionStep: String(raw.actionStep || 'Mantén tu constancia esta semana.'),
  };
}

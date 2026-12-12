/**
 * Configuración centralizada de planes y suscripciones de MiSalud+ / Mi Salud Pro.
 * Edita precios, límites y funciones aquí sin modificar el resto de la aplicación.
 */
import {
  BillingPeriod,
  SubscriptionPlanId,
  SubscriptionProductId,
  UserSubscription,
} from './types/health';

export type PlanFeatureKey =
  | 'squat_camera'
  | 'meal_scanner'
  | 'full_stats'
  | 'body_measurements'
  | 'progress_photos'
  | 'cloud_sync'
  | 'ios_widget'
  | 'advanced_reminders'
  | 'ai_summary'
  | 'pdf_export'
  | 'full_backup'
  | 'early_access';

export interface PlanDefinition {
  id: SubscriptionPlanId;
  name: string;
  tagline: string;
  badge?: string;
  recommended?: boolean;
  monthlyPriceUsd: number;
  yearlyPriceUsd: number;
  yearlySavingsLabel?: string;
  monthlyProductId?: SubscriptionProductId;
  yearlyProductId?: SubscriptionProductId;
  /** null = ilimitado */
  monthlyMealScansLimit: number | null;
  features: string[];
}

export const TRIAL_DAYS = 7;

/**
 * Interruptor de facturación real de tiendas (RevenueCat / StoreKit / Play Billing).
 * Cámbialo a `true` únicamente cuando hayas configurado las claves de RevenueCat
 * y creado los productos en App Store Connect / Google Play Console.
 */
export const BILLING_CONFIG = {
  revenueCatEnabled: false,
  appleApiKeyConfigured: false,
  googleApiKeyConfigured: false,
} as const;

export const PLANS: Record<SubscriptionPlanId, PlanDefinition> = {
  free: {
    id: 'free',
    name: 'Gratis',
    tagline: 'Todo lo esencial para comenzar tus hábitos',
    monthlyPriceUsd: 0,
    yearlyPriceUsd: 0,
    monthlyMealScansLimit: 3,
    features: [
      'Anillos de actividad, pasos, calorías y minutos de ejercicio',
      'Rutinas guiadas básicas',
      'Hábitos: agua, sueño y Kegel',
      'Registro manual de comidas y macros',
      'Carrera y caminata con GPS',
      'Rachas, logros y niveles',
      '3 escaneos de comida con IA al mes',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    tagline: 'Entrenamiento con cámara, estadísticas y nube',
    badge: 'Recomendado',
    recommended: true,
    monthlyPriceUsd: 4.99,
    yearlyPriceUsd: 29.99,
    yearlySavingsLabel: 'Ahorra 50%',
    monthlyProductId: 'misalud_pro_monthly',
    yearlyProductId: 'misalud_pro_yearly',
    monthlyMealScansLimit: 100,
    features: [
      'Todo lo del plan Gratis',
      'Sentadillas con cámara e IA sin límite',
      'Escáner de comidas con IA: 100 escaneos al mes',
      'Estadísticas completas (7/30 días), medidas corporales y fotos de progreso',
      'Sincronización en la nube y widget de iOS',
      'Recordatorios avanzados',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    tagline: 'IA ilimitada, reportes PDF y respaldo total',
    monthlyPriceUsd: 9.99,
    yearlyPriceUsd: 59.99,
    yearlySavingsLabel: 'Ahorra 50%',
    monthlyProductId: 'misalud_premium_monthly',
    yearlyProductId: 'misalud_premium_yearly',
    monthlyMealScansLimit: null,
    features: [
      'Todo lo del plan Pro',
      'Escáner de comidas con IA ilimitado',
      'Resumen inteligente semanal con IA',
      'Plan semanal en PDF',
      'Respaldo completo de datos',
      'Acceso anticipado a funciones nuevas',
    ],
  },
};

export const PLAN_ORDER: SubscriptionPlanId[] = ['free', 'pro', 'premium'];

export const FEATURE_REQUIRED_PLAN: Record<PlanFeatureKey, SubscriptionPlanId> = {
  meal_scanner: 'free',
  squat_camera: 'pro',
  full_stats: 'pro',
  body_measurements: 'pro',
  progress_photos: 'pro',
  cloud_sync: 'pro',
  ios_widget: 'pro',
  advanced_reminders: 'pro',
  ai_summary: 'premium',
  pdf_export: 'premium',
  full_backup: 'premium',
  early_access: 'premium',
};

export const FEATURE_LABELS: Record<PlanFeatureKey, { title: string; description: string }> = {
  squat_camera: {
    title: 'Sentadillas con cámara e IA',
    description: 'Conteo automático en tiempo real y análisis de forma sin límite.',
  },
  meal_scanner: {
    title: 'Escáner de comidas con IA',
    description: 'Desbloquea 100 escaneos/mes en Pro o escaneos ilimitados en Premium.',
  },
  full_stats: {
    title: 'Estadísticas completas (7/30 días)',
    description: 'Historial extendido de 30 días, tendencias y métricas avanzadas.',
  },
  body_measurements: {
    title: 'Medidas corporales',
    description: 'Seguimiento detallado de peso, cintura, abdomen, pecho y brazos.',
  },
  progress_photos: {
    title: 'Fotos de progreso',
    description: 'Guarda y compara tu evolución visual en el tiempo.',
  },
  cloud_sync: {
    title: 'Sincronización en la nube',
    description: 'Respalda y sincroniza tu progreso en la nube entre sesiones.',
  },
  ios_widget: {
    title: 'Widget de iOS',
    description: 'Visualiza tus anillos y progreso diario directo en la pantalla de inicio.',
  },
  advanced_reminders: {
    title: 'Recordatorios avanzados',
    description: 'Alertas personalizadas de hidratación, comidas, Kegel, sueño y despertar.',
  },
  ai_summary: {
    title: 'Resumen inteligente semanal con IA',
    description: 'Diagnóstico semanal personalizado basado en tus datos reales.',
  },
  pdf_export: {
    title: 'Plan semanal en PDF',
    description: 'Genera y exporta tu plan completo de entrenamiento y nutrición en PDF.',
  },
  full_backup: {
    title: 'Respaldo completo de datos',
    description: 'Exporta una copia íntegra de toda tu historia en formato JSON.',
  },
  early_access: {
    title: 'Acceso anticipado',
    description: 'Prueba antes que nadie las nuevas funciones de MiSalud+.',
  },
};

const PLAN_RANK: Record<SubscriptionPlanId, number> = {
  free: 0,
  pro: 1,
  premium: 2,
};

export function getCurrentYearMonth(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function createDefaultFreeSubscription(date = new Date()): UserSubscription {
  return {
    planId: 'free',
    startedAt: date.toISOString(),
    expiresAt: null,
    trialActive: false,
    trialUsed: false,
    mealScansMonth: getCurrentYearMonth(date),
    mealScansUsed: 0,
    willRenew: false,
    storeSource: 'none',
    lastVerifiedAt: null,
  };
}

export function createNewUserTrialSubscription(date = new Date()): UserSubscription {
  const expires = new Date(date.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
  return {
    planId: 'pro',
    startedAt: date.toISOString(),
    expiresAt: expires.toISOString(),
    trialActive: true,
    trialUsed: true,
    mealScansMonth: getCurrentYearMonth(date),
    mealScansUsed: 0,
    willRenew: false,
    storeSource: 'trial',
    lastVerifiedAt: date.toISOString(),
  };
}

/**
 * Devuelve el plan efectivo del usuario considerando expiración de prueba o suscripción.
 * Si expiró, degrada a 'free' sin borrar datos.
 */
export function getEffectivePlanId(
  sub?: UserSubscription | null,
  now = new Date()
): SubscriptionPlanId {
  if (!sub || sub.planId === 'free') return 'free';
  if (sub.expiresAt) {
    const expMs = Date.parse(sub.expiresAt);
    if (!Number.isNaN(expMs) && expMs <= now.getTime()) {
      return 'free';
    }
  }
  return sub.planId;
}

export function normalizeSubscription(
  sub?: UserSubscription | null,
  now = new Date()
): UserSubscription {
  const base = sub ? { ...sub } : createDefaultFreeSubscription(now);
  const currentMonth = getCurrentYearMonth(now);
  if (base.mealScansMonth !== currentMonth) {
    base.mealScansMonth = currentMonth;
    base.mealScansUsed = 0;
  }
  const effective = getEffectivePlanId(base, now);
  if (effective === 'free' && base.planId !== 'free') {
    base.planId = 'free';
    base.trialActive = false;
    base.willRenew = false;
  }
  return base;
}

export function hasPlanFeature(
  sub: UserSubscription | undefined | null,
  feature: PlanFeatureKey,
  now = new Date()
): boolean {
  const effective = getEffectivePlanId(sub, now);
  const required = FEATURE_REQUIRED_PLAN[feature];
  return PLAN_RANK[effective] >= PLAN_RANK[required];
}

export function getMealScanQuota(
  sub: UserSubscription | undefined | null,
  now = new Date()
): {
  planId: SubscriptionPlanId;
  used: number;
  limit: number | null;
  remaining: number | null;
  canScan: boolean;
} {
  const normalized = normalizeSubscription(sub, now);
  const planId = getEffectivePlanId(normalized, now);
  const limit = PLANS[planId].monthlyMealScansLimit;
  const used = normalized.mealScansUsed;
  if (limit === null) {
    return { planId, used, limit: null, remaining: null, canScan: true };
  }
  const remaining = Math.max(0, limit - used);
  return {
    planId,
    used,
    limit,
    remaining,
    canScan: remaining > 0,
  };
}

export function getProductIdForPlan(
  planId: Exclude<SubscriptionPlanId, 'free'>,
  period: BillingPeriod
): SubscriptionProductId {
  if (planId === 'pro') {
    return period === 'yearly' ? 'misalud_pro_yearly' : 'misalud_pro_monthly';
  }
  return period === 'yearly' ? 'misalud_premium_yearly' : 'misalud_premium_monthly';
}

export function getPlanFromProductId(productId: string): {
  planId: Exclude<SubscriptionPlanId, 'free'>;
  period: BillingPeriod;
} | null {
  switch (productId) {
    case 'misalud_pro_monthly':
      return { planId: 'pro', period: 'monthly' };
    case 'misalud_pro_yearly':
      return { planId: 'pro', period: 'yearly' };
    case 'misalud_premium_monthly':
      return { planId: 'premium', period: 'monthly' };
    case 'misalud_premium_yearly':
      return { planId: 'premium', period: 'yearly' };
    default:
      return null;
  }
}

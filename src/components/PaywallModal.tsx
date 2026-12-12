import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Crown,
  Info,
  Loader2,
  Lock,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import {
  BILLING_CONFIG,
  FEATURE_LABELS,
  getEffectivePlanId,
  getProductIdForPlan,
  PLAN_ORDER,
  PlanFeatureKey,
  PLANS,
  TRIAL_DAYS,
} from '../plans';
import { BillingPeriod, SubscriptionPlanId, UserSubscription } from '../types/health';
import {
  NativeBillingResult,
  purchaseNativeSubscription,
  restoreNativePurchases,
} from '../utils/nativeBilling';
import { LegalDocTab, LegalDocumentsModal } from './LegalDocumentsModal';

interface PaywallModalProps {
  subscription: UserSubscription;
  userId: string;
  isGuest: boolean;
  blockedFeature?: PlanFeatureKey | null;
  customReason?: string | null;
  onClose: () => void;
  onVerifiedBilling: (result: NativeBillingResult) => void;
  onActivateTrial: () => { ok: boolean; error?: string };
  onRequestCreateAccount: () => void;
}

export function PaywallModal({
  subscription,
  userId,
  isGuest,
  blockedFeature,
  customReason,
  onClose,
  onVerifiedBilling,
  onActivateTrial,
  onRequestCreateAccount,
}: PaywallModalProps) {
  const [period, setPeriod] = useState<BillingPeriod>('yearly');
  const [loadingPlan, setLoadingPlan] = useState<SubscriptionPlanId | 'restore' | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [guestPromptVisible, setGuestPromptVisible] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalDocTab | null>(null);

  const effectivePlan = getEffectivePlanId(subscription);
  const blockedInfo = blockedFeature ? FEATURE_LABELS[blockedFeature] : null;

  useEffect(() => {
    const onBack = () => {
      if (legalTab) setLegalTab(null);
      else onClose();
    };
    window.addEventListener('flutter-back', onBack);
    return () => window.removeEventListener('flutter-back', onBack);
  }, [legalTab, onClose]);

  const handleSelectPlan = async (planId: SubscriptionPlanId) => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (planId === 'free') {
      onClose();
      return;
    }

    if (isGuest) {
      setGuestPromptVisible(true);
      return;
    }

    const productId = getProductIdForPlan(planId, period);
    setLoadingPlan(planId);
    try {
      const res = await purchaseNativeSubscription(productId, userId);
      if (res.ok) {
        onVerifiedBilling(res);
        setStatusMessage(`¡Suscripción ${PLANS[planId].name} activada correctamente!`);
        window.setTimeout(onClose, 1200);
      } else if (res.cancelled) {
        setStatusMessage('Compra cancelada.');
      } else {
        setErrorMessage(
          res.error ||
            'No se pudo completar la compra. Verifica tu método de pago e intenta de nuevo.'
        );
      }
    } finally {
      setLoadingPlan(null);
    }
  };

  const handleRestore = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    if (isGuest) {
      setGuestPromptVisible(true);
      return;
    }
    setLoadingPlan('restore');
    try {
      const res = await restoreNativePurchases(userId);
      if (res.ok && res.activePlanId && res.activePlanId !== 'free') {
        onVerifiedBilling(res);
        setStatusMessage(`Compras restauradas: Plan ${PLANS[res.activePlanId].name} activo.`);
        window.setTimeout(onClose, 1200);
      } else if (res.ok) {
        setStatusMessage('No se encontraron suscripciones activas para restaurar.');
      } else {
        setErrorMessage(res.error || 'No se pudieron restaurar las compras.');
      }
    } finally {
      setLoadingPlan(null);
    }
  };

  const handleStartTrial = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    if (isGuest) {
      setGuestPromptVisible(true);
      return;
    }
    const res = onActivateTrial();
    if (res.ok) {
      setStatusMessage(`¡Prueba gratuita de ${TRIAL_DAYS} días de Pro activada!`);
      window.setTimeout(onClose, 1100);
    } else {
      setErrorMessage(res.error || 'No se pudo activar la prueba gratuita.');
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[130] bg-[#070A08] text-[#F4F7F4] flex flex-col overflow-y-auto">
      {/* Header */}
      <div
        className="px-4 pb-3 flex items-center justify-between bg-[#070A08]/95 backdrop-blur-md border-b border-white/8 sticky top-0 z-20"
        style={{ paddingTop: 'max(3.2rem, env(safe-area-inset-top, 20px))' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#74D834]/15 border border-[#74D834]/35 flex items-center justify-center text-[#74D834]">
            <Crown className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-extrabold text-white leading-tight">
              MiSalud+ Planes
            </h2>
            <p className="text-[10px] text-[#8E9D93]">
              Plan actual: <strong className="text-[#74D834]">{PLANS[effectivePlan].name}</strong>
              {subscription.trialActive ? ` (Prueba ${TRIAL_DAYS} días)` : ''}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar planes"
          className="w-9 h-9 rounded-full bg-[#18211C] hover:bg-white/14 flex items-center justify-center text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-4 max-w-2xl mx-auto w-full pb-12">
        {/* Motivo de bloqueo */}
        {(blockedInfo || customReason) && (
          <div className="rounded-2xl bg-[#131A16] border border-[#74D834]/35 p-3.5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#74D834]/15 flex items-center justify-center text-[#74D834] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-white">
                {blockedInfo?.title || 'Desbloquea todo el potencial de MiSalud+'}
              </p>
              <p className="text-[11px] text-[#8E9D93]">
                {customReason || blockedInfo?.description}
              </p>
            </div>
          </div>
        )}

        {/* Banner de prueba gratuita 7 días */}
        {!subscription.trialUsed && effectivePlan === 'free' && (
          <div className="rounded-3xl bg-gradient-to-br from-[#132214] to-[#0E1610] border border-[#74D834]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#74D834]/20 text-[#74D834] text-[10px] font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>{TRIAL_DAYS} días gratis</span>
              </div>
              <p className="font-display text-sm font-bold text-white">
                Prueba Pro gratis durante {TRIAL_DAYS} días
              </p>
              <p className="text-[11px] text-[#9AA89E]">
                Sentadillas con cámara, 100 escaneos/mes, estadísticas completas, nube y widget iOS.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStartTrial}
              className="min-h-[44px] px-4 rounded-2xl bg-[#74D834] text-[#081007] font-display font-extrabold text-xs shrink-0 cursor-pointer hover:bg-[#82E63E] apple-press"
            >
              Activar {TRIAL_DAYS} días gratis
            </button>
          </div>
        )}

        {/* Selector Mensual / Anual */}
        <div className="flex items-center justify-center">
          <div className="inline-flex p-1 rounded-2xl bg-[#131A16] border border-white/10">
            <button
              type="button"
              onClick={() => setPeriod('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                period === 'monthly'
                  ? 'bg-[#74D834] text-[#081007]'
                  : 'text-[#8E9D93] hover:text-white'
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setPeriod('yearly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all inline-flex items-center gap-1.5 ${
                period === 'yearly'
                  ? 'bg-[#74D834] text-[#081007]'
                  : 'text-[#8E9D93] hover:text-white'
              }`}
            >
              <span>Anual</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[9px] font-extrabold ${
                  period === 'yearly'
                    ? 'bg-[#081007]/15 text-[#081007]'
                    : 'bg-[#74D834]/20 text-[#74D834]'
                }`}
              >
                Ahorra 50%
              </span>
            </button>
          </div>
        </div>

        {/* Aviso Modo Invitado */}
        {guestPromptVisible && (
          <div className="rounded-2xl bg-amber-500/12 border border-amber-500/35 p-3.5 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <UserPlus className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-white">
                  Crea una cuenta para guardar tu suscripción
                </p>
                <p className="text-[11px] text-[#C5D0C8]">
                  Estás en modo invitado. Crea una cuenta gratuita primero para no perder tu compra
                  al cambiar de dispositivo o reinstalar.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestCreateAccount();
              }}
              className="w-full min-h-[40px] rounded-xl bg-[#74D834] text-[#081007] font-display font-bold text-xs cursor-pointer"
            >
              Crear cuenta gratis y continuar
            </button>
          </div>
        )}

        {/* Mensajes de estado o error */}
        {statusMessage && (
          <div className="rounded-2xl bg-[#74D834]/15 border border-[#74D834]/35 p-3 text-xs text-[#74D834] font-semibold">
            {statusMessage}
          </div>
        )}
        {errorMessage && (
          <div className="rounded-2xl bg-amber-500/12 border border-amber-500/30 p-3 text-xs text-amber-200 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* 3 Tarjetas de Planes: Gratis / Pro (Recomendado) / Premium */}
        <div className="space-y-3">
          {PLAN_ORDER.map((planId) => {
            const plan = PLANS[planId];
            const isCurrent = effectivePlan === planId;
            const isRecommended = Boolean(plan.recommended);
            const price =
              planId === 'free'
                ? 'US$0'
                : period === 'yearly'
                  ? `US$${plan.yearlyPriceUsd.toFixed(2)}/año`
                  : `US$${plan.monthlyPriceUsd.toFixed(2)}/mes`;
            const equivMonthly =
              planId !== 'free' && period === 'yearly'
                ? `Equivale a US$${(plan.yearlyPriceUsd / 12).toFixed(2)}/mes`
                : null;

            return (
              <div
                key={plan.id}
                className={`rounded-[26px] p-4 border transition-all relative ${
                  isRecommended
                    ? 'bg-gradient-to-b from-[#142317] to-[#101812] border-[#74D834]/60 shadow-lg shadow-[#74D834]/10'
                    : 'bg-[#131A16] border-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-extrabold text-white">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#74D834] text-[#081007] text-[9px] font-extrabold uppercase tracking-wider">
                          {plan.badge}
                        </span>
                      )}
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-full bg-white/12 text-white text-[9px] font-bold uppercase tracking-wider">
                          Tu plan
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#8E9D93] mt-0.5">{plan.tagline}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-mono-nums text-base font-black text-white">{price}</p>
                    {equivMonthly && (
                      <p className="text-[10px] text-[#74D834] font-semibold">{equivMonthly}</p>
                    )}
                    {planId !== 'free' && period === 'yearly' && plan.yearlySavingsLabel && (
                      <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-[#74D834]/15 text-[#74D834] text-[9px] font-bold">
                        {plan.yearlySavingsLabel}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-1.5 mb-4">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-[#D2DDD5]">
                      <Check className="w-3.5 h-3.5 text-[#74D834] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {planId === 'free' ? (
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full min-h-[42px] rounded-2xl bg-white/8 hover:bg-white/12 text-white font-display font-semibold text-xs cursor-pointer"
                  >
                    {isCurrent ? 'Continuar con Gratis' : 'Cerrar'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={loadingPlan !== null || (isCurrent && !subscription.trialActive)}
                    onClick={() => void handleSelectPlan(planId)}
                    className={`w-full min-h-[46px] rounded-2xl font-display font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50 ${
                      isRecommended
                        ? 'bg-[#74D834] text-[#081007] hover:bg-[#82E63E]'
                        : 'bg-white/12 text-white hover:bg-white/18 border border-white/15'
                    }`}
                  >
                    {loadingPlan === planId ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verificando compra...</span>
                      </>
                    ) : isCurrent && !subscription.trialActive ? (
                      <span>Plan activo</span>
                    ) : (
                      <span>
                        Elegir {plan.name} ({period === 'yearly' ? 'Anual' : 'Mensual'})
                      </span>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Estado de configuración de tiendas si RevenueCat aún está apagado */}
        {!BILLING_CONFIG.revenueCatEnabled && (
          <div className="rounded-2xl bg-white/4 border border-white/8 p-3 text-[11px] text-[#8E9D93] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#74D834] shrink-0 mt-0.5" />
            <span>
              Pagos preparados para App Store y Google Play (productos{' '}
              <code>misalud_pro_monthly</code>, <code>misalud_pro_yearly</code>,{' '}
              <code>misalud_premium_monthly</code>, <code>misalud_premium_yearly</code>). Las
              suscripciones solo se activan tras verificación real de la tienda.
            </span>
          </div>
        )}

        {/* Restaurar compras + Enlaces legales */}
        <div className="pt-2 space-y-3 text-center">
          <button
            type="button"
            disabled={loadingPlan !== null}
            onClick={() => void handleRestore()}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#74D834] hover:underline cursor-pointer disabled:opacity-50"
          >
            {loadingPlan === 'restore' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <RefreshCcw className="w-3.5 h-3.5" />
            )}
            <span>Restaurar compras</span>
          </button>

          <div className="flex items-center justify-center gap-4 text-[11px] text-[#8E9D93]">
            <button
              type="button"
              onClick={() => setLegalTab('terms')}
              className="hover:text-white underline cursor-pointer"
            >
              Términos de uso
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="hover:text-white underline cursor-pointer"
            >
              Política de privacidad
            </button>
          </div>
        </div>
      </div>

      {legalTab && (
        <LegalDocumentsModal initialTab={legalTab} onClose={() => setLegalTab(null)} />
      )}
    </div>,
    document.body
  );
}

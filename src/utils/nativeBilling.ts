/**
 * Puente de suscripciones reales (RevenueCat / StoreKit / Google Play Billing)
 * a través de FlutterChannel. Nunca activa planes sin compra verificada.
 */
import { BILLING_CONFIG } from '../plans';
import { SubscriptionPlanId, SubscriptionProductId } from '../types/health';

export interface NativeBillingResult {
  ok: boolean;
  action: 'purchaseSubscription' | 'restorePurchases' | 'getSubscriptionStatus';
  activePlanId?: SubscriptionPlanId;
  productId?: SubscriptionProductId;
  expiresAt?: string | null;
  willRenew?: boolean;
  storeSource?: 'apple' | 'google';
  cancelled?: boolean;
  notConfigured?: boolean;
  error?: string;
}

interface FlutterBridgeWindow extends Window {
  FlutterChannel?: { postMessage: (msg: string) => void };
}

export function isFlutterBillingAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as FlutterBridgeWindow).FlutterChannel);
}

function sendBillingCommand(
  payload: Record<string, unknown>,
  timeoutMs = 30000
): Promise<NativeBillingResult> {
  if (!BILLING_CONFIG.revenueCatEnabled) {
    return Promise.resolve({
      ok: false,
      action: payload.action as NativeBillingResult['action'],
      notConfigured: true,
      error:
        'Las compras en App Store / Google Play aún requieren configurar las claves de RevenueCat y dar de alta los productos en las tiendas.',
    });
  }

  const w = window as FlutterBridgeWindow;
  if (!w.FlutterChannel) {
    return Promise.resolve({
      ok: false,
      action: payload.action as NativeBillingResult['action'],
      notConfigured: true,
      error:
        'Las suscripciones se procesan dentro de la app móvil iOS o Android (App Store / Google Play).',
    });
  }

  return new Promise((resolve) => {
    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      window.removeEventListener('flutter-billing-result', onResult as EventListener);
      resolve({
        ok: false,
        action: payload.action as NativeBillingResult['action'],
        error: 'Tiempo de espera agotado al consultar la tienda.',
      });
    }, timeoutMs);

    const onResult = (ev: CustomEvent<NativeBillingResult>) => {
      if (settled) return;
      const detail = ev.detail;
      if (!detail || (detail.action && detail.action !== payload.action)) return;
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener('flutter-billing-result', onResult as EventListener);
      resolve(detail);
    };

    window.addEventListener('flutter-billing-result', onResult as EventListener);
    try {
      w.FlutterChannel!.postMessage(JSON.stringify(payload));
    } catch (err) {
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener('flutter-billing-result', onResult as EventListener);
      resolve({
        ok: false,
        action: payload.action as NativeBillingResult['action'],
        error: err instanceof Error ? err.message : 'No se pudo contactar el puente nativo.',
      });
    }
  });
}

export function purchaseNativeSubscription(
  productId: SubscriptionProductId,
  appUserId: string
): Promise<NativeBillingResult> {
  return sendBillingCommand({
    action: 'purchaseSubscription',
    productId,
    appUserId,
    revenueCatEnabled: BILLING_CONFIG.revenueCatEnabled,
  });
}

export function restoreNativePurchases(appUserId: string): Promise<NativeBillingResult> {
  return sendBillingCommand({
    action: 'restorePurchases',
    appUserId,
    revenueCatEnabled: BILLING_CONFIG.revenueCatEnabled,
  });
}

export function checkNativeSubscriptionStatus(appUserId: string): Promise<NativeBillingResult> {
  return sendBillingCommand(
    {
      action: 'getSubscriptionStatus',
      appUserId,
      revenueCatEnabled: BILLING_CONFIG.revenueCatEnabled,
    },
    10000
  );
}

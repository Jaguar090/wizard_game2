export type MediaFailReason =
  | 'ok'
  | 'unsupported'
  | 'insecure_context'
  | 'iframe_policy_blocked'
  | 'permission_denied'
  | 'service_blocked'
  | 'not_found'
  | 'device_in_use'
  | 'gesture_required'
  | 'network_error'
  | 'unknown';

export interface MediaCheckResult {
  ok: boolean;
  reason: MediaFailReason;
  messageJa: string;
}

interface PolicyLike {
  allowsFeature?(feature: string): boolean;
}

interface UserActivationLike {
  isActive?: boolean;
  hasBeenActive?: boolean;
}

export function isEmbeddedIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function isFeatureBlockedByPolicy(feature: 'camera' | 'microphone'): boolean {
  const doc = document as unknown as {
    permissionsPolicy?: PolicyLike;
    featurePolicy?: PolicyLike;
  };
  try {
    if (doc.permissionsPolicy?.allowsFeature) {
      return doc.permissionsPolicy.allowsFeature(feature) === false;
    }
    if (doc.featurePolicy?.allowsFeature) {
      return doc.featurePolicy.allowsFeature(feature) === false;
    }
  } catch {
    // Ignore policy introspection failures
  }
  return false;
}

export function hasActiveUserGesture(): boolean {
  const nav = navigator as unknown as { userActivation?: UserActivationLike };
  if (nav.userActivation && typeof nav.userActivation.isActive === 'boolean') {
    return nav.userActivation.isActive;
  }
  return true;
}

export async function queryPermissionState(
  name: 'camera' | 'microphone'
): Promise<'granted' | 'denied' | 'prompt' | 'unknown'> {
  try {
    if (!navigator.permissions?.query) return 'unknown';
    const status = await navigator.permissions.query({ name: name as PermissionName });
    if (status.state === 'granted' || status.state === 'denied' || status.state === 'prompt') {
      return status.state;
    }
  } catch {
    // Some browsers throw TypeError for camera/microphone in permissions.query
  }
  return 'unknown';
}

export async function listMediaInputDevices(
  kind: 'videoinput' | 'audioinput'
): Promise<{ total: number; deviceIds: string[] }> {
  try {
    if (!navigator.mediaDevices?.enumerateDevices) {
      return { total: -1, deviceIds: [] };
    }
    const devices = await navigator.mediaDevices.enumerateDevices();
    const matched = devices.filter((d) => d.kind === kind);
    const deviceIds = matched.map((d) => d.deviceId).filter((id) => Boolean(id));
    return { total: matched.length, deviceIds };
  } catch {
    return { total: -1, deviceIds: [] };
  }
}

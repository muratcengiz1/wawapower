/**
 * State shared by every animated scene on the page: one pause choice and one tilt reading.
 * Tilt values are only used for drawing; they are never stored or sent.
 */

/** iOS Safari only reports phone tilt after the visitor allows it from a tap. */
type TiltPermissionApi = {
  requestPermission?: () => Promise<"granted" | "denied">;
};

/** Phone tilt, in degrees, that leans a scene all the way. */
const FULL_TILT = 20;
/** How long to wait for a reading before offering the permission button. */
const TILT_WAIT_MS = 1000;

function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();

  return {
    get: () => value,
    set(next: T) {
      if (next !== value) {
        value = next;
        listeners.forEach((listener) => listener());
      }
    },
    subscribe(listener: () => void) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** True while the visitor has paused the animations. Kept while moving between pages. */
export const pausedStore = createStore(false);

/** True while tilt needs a tap before it can be read. */
export const asksForTiltStore = createStore(false);

let tilt: number | null = null;
let watchers = 0;
let waitTimer = 0;
let permissionAnswered = false;

/** Sideways tilt from -1 to 1, or null where the device reports none. */
export const readTilt = () => tilt;

function onOrientation({ beta, gamma }: DeviceOrientationEvent) {
  if (beta === null || gamma === null) {
    return;
  }
  window.clearTimeout(waitTimer);
  asksForTiltStore.set(false);

  // Measured from gravity, so it is right in both portrait and landscape.
  const radians = Math.PI / 180;
  const angle = (window.screen.orientation?.angle ?? 0) * radians;
  const sideways =
    Math.cos(angle) * Math.cos(beta * radians) * Math.sin(gamma * radians) +
    Math.sin(angle) * Math.sin(beta * radians);
  const lean = Math.asin(Math.max(-1, Math.min(1, sideways))) / (FULL_TILT * radians);
  tilt = Math.max(-1, Math.min(1, lean));
}

/** Reads phone tilt while at least one scene is on the page. Returns the stop function. */
export function watchTilt() {
  if (
    !("DeviceOrientationEvent" in window) ||
    !window.matchMedia("(pointer: coarse)").matches
  ) {
    return () => {};
  }

  watchers++;
  if (watchers === 1) {
    window.addEventListener("deviceorientation", onOrientation);
    // Where tilt needs no permission, readings simply arrive. Other browsers than iOS Safari
    // expose requestPermission too, so the button depends on readings, not on the API.
    if (
      !permissionAnswered &&
      (DeviceOrientationEvent as TiltPermissionApi).requestPermission
    ) {
      waitTimer = window.setTimeout(() => asksForTiltStore.set(true), TILT_WAIT_MS);
    }
  }

  return () => {
    watchers--;
    if (watchers === 0) {
      window.removeEventListener("deviceorientation", onOrientation);
      window.clearTimeout(waitTimer);
      asksForTiltStore.set(false);
      tilt = null;
    }
  };
}

/** Call from a tap: iOS shows its permission prompt only then. */
export async function requestTilt() {
  try {
    const answer = await (DeviceOrientationEvent as TiltPermissionApi).requestPermission?.();
    if (answer === "granted") {
      // Re-registered on purpose: iOS sends readings to listeners added after consent.
      window.removeEventListener("deviceorientation", onOrientation);
      if (watchers > 0) {
        window.addEventListener("deviceorientation", onOrientation);
      }
    }
  } catch {
    // The scenes work without tilt, so a refused prompt needs no message.
  }
  permissionAnswered = true;
  asksForTiltStore.set(false);
}

/**
 * Navigation Metrics Interceptor
 *
 * Automatically tracks screen load times by intercepting navigation events.
 * No modifications needed in individual screens - works globally.
 *
 * How it works:
 * 1. Listens to navigation state changes from expo-router
 * 2. Records start time when navigation begins (state change)
 * 3. Records end time after React commit phase (via requestAnimationFrame)
 * 4. Calculates and logs the transition duration
 *
 * Usage:
 * - Wrap your app with NavigationMetricsProvider
 * - Or call useNavigationMetrics() in _layout.tsx
 */

import { useEffect, useRef } from 'react';
import { usePathname, useSegments } from 'expo-router';
import { InteractionManager } from 'react-native';
import { EXPO_PUBLIC_SHOW_PERFORMANCE_METRICS } from '@/lib/env';

interface NavigationMetric {
  type: 'navigation';
  fromScreen: string | null;
  toScreen: string;
  duration: number;
  timestamp: number;
  segments: string[];
}

// Store for navigation metrics
const navigationMetrics: NavigationMetric[] = [];
const MAX_METRICS = 100;

const DEBUG_ENABLED = EXPO_PUBLIC_SHOW_PERFORMANCE_METRICS;

function log(message: string, data?: unknown) {
  if (DEBUG_ENABLED) {
    console.log(`[NAV-PERF] ${message}`, data ?? '');
  }
}

/**
 * Get all navigation metrics
 */
export function getNavigationMetrics(): NavigationMetric[] {
  return [...navigationMetrics];
}

/**
 * Clear navigation metrics
 */
export function clearNavigationMetrics(): void {
  navigationMetrics.length = 0;
  log('Navigation metrics cleared');
}

/**
 * Get navigation metrics summary
 */
export function getNavigationSummary() {
  if (navigationMetrics.length === 0) {
    return { count: 0, avgDuration: 0, slowest: null, fastest: null };
  }

  const durations = navigationMetrics.map((m) => m.duration);
  const avgDuration = durations.reduce((a, b) => a + b, 0) / durations.length;
  const slowest = navigationMetrics.reduce((a, b) => (a.duration > b.duration ? a : b));
  const fastest = navigationMetrics.reduce((a, b) => (a.duration < b.duration ? a : b));

  return {
    count: navigationMetrics.length,
    avgDuration: Math.round(avgDuration),
    slowest: { screen: slowest.toScreen, duration: slowest.duration },
    fastest: { screen: fastest.toScreen, duration: fastest.duration },
  };
}

/**
 * Internal hook implementation - runs when EXPO_PUBLIC_SHOW_PERFORMANCE_METRICS=true
 */
function useNavigationMetricsDev() {
  const pathname = usePathname();
  const segments = useSegments();
  const navigationStartRef = useRef<number | null>(null);
  const previousScreenRef = useRef<string | null>(null);
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    // Skip first render (initial load)
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      previousScreenRef.current = pathname;
      log(`Initial screen: ${pathname}`);
      return;
    }

    // Navigation started - record start time
    navigationStartRef.current = performance.now();
    const fromScreen = previousScreenRef.current;
    const toScreen = pathname;

    // Use InteractionManager to wait until animations complete
    // Then use requestAnimationFrame to wait for paint
    const handle = InteractionManager.runAfterInteractions(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (navigationStartRef.current !== null) {
            const duration = performance.now() - navigationStartRef.current;

            const metric: NavigationMetric = {
              type: 'navigation',
              fromScreen,
              toScreen,
              duration: Math.round(duration),
              timestamp: Date.now(),
              segments: [...segments],
            };

            // Add to metrics, keep last MAX_METRICS
            navigationMetrics.push(metric);
            if (navigationMetrics.length > MAX_METRICS) {
              navigationMetrics.shift();
            }

            // Log with color coding
            const status = duration < 300 ? '🟢' : duration < 500 ? '🟡' : '🔴';
            log(`${status} ${fromScreen} → ${toScreen}`, {
              duration: `${Math.round(duration)}ms`,
              segments,
            });

            navigationStartRef.current = null;
          }
        });
      });
    });

    previousScreenRef.current = pathname;

    return () => {
      handle.cancel();
    };
  }, [pathname, segments]);

  return {
    currentScreen: pathname,
    metrics: navigationMetrics,
    getSummary: getNavigationSummary,
    clear: clearNavigationMetrics,
  };
}

/**
 * No-op hook when metrics disabled - zero overhead
 */
function useNavigationMetricsProd() {
  return {
    currentScreen: '',
    metrics: [] as NavigationMetric[],
    getSummary: getNavigationSummary,
    clear: clearNavigationMetrics,
  };
}

/**
 * Hook to automatically track navigation timing
 * Place this in your root _layout.tsx
 *
 * NOTE: This hook is a no-op when EXPO_PUBLIC_SHOW_PERFORMANCE_METRICS is false/unset.
 */
export const useNavigationMetrics = EXPO_PUBLIC_SHOW_PERFORMANCE_METRICS
  ? useNavigationMetricsDev
  : useNavigationMetricsProd;

/**
 * Get the current screen name from pathname
 */
export function getScreenNameFromPath(pathname: string): string {
  // Extract meaningful screen name from path
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return 'Home';

  // Handle dynamic routes like [id]
  const lastPart = parts[parts.length - 1];
  if (lastPart.startsWith('[') && lastPart.endsWith(']')) {
    // Return parent + dynamic part
    return parts.length > 1 ? `${parts[parts.length - 2]}/${lastPart}` : lastPart;
  }

  return lastPart;
}

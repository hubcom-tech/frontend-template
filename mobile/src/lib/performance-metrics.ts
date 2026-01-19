/**
 * Performance Metrics Utility
 *
 * Collects and logs performance metrics for baseline measurements.
 * Part of Mobile Performance Optimization (001-mobile-performance)
 *
 * Usage:
 * - Call measureScreenLoad() when screen mounts to track load time
 * - Call measureRenderTime() around expensive operations
 * - Call trackWebSocketSubscription() to monitor WS subscription counts
 *
 * Metrics are logged to console for Flipper/React DevTools analysis.
 */

interface PerformanceMetric {
  type: 'screen_load' | 'render' | 'websocket' | 'memory' | 'interaction';
  name: string;
  duration?: number;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

interface ScreenLoadMetric {
  screenName: string;
  startTime: number;
  firstContentTime?: number;
  interactiveTime?: number;
}

const activeScreenLoads: Map<string, ScreenLoadMetric> = new Map();
const wsSubscriptions: Map<string, Set<string>> = new Map();
const metrics: PerformanceMetric[] = [];

const DEBUG_ENABLED = __DEV__;

function log(message: string, data?: unknown) {
  if (DEBUG_ENABLED) {
    console.log(`[PERF] ${message}`, data ?? '');
  }
}

/**
 * Start measuring screen load time
 * Call this in useEffect on mount
 */
export function startScreenLoad(screenName: string): void {
  const startTime = performance.now();
  activeScreenLoads.set(screenName, {
    screenName,
    startTime,
  });
  log(`Screen load started: ${screenName}`);
}

/**
 * Mark when first content appears (skeleton, placeholder, etc.)
 */
export function markFirstContent(screenName: string): void {
  const metric = activeScreenLoads.get(screenName);
  if (metric) {
    metric.firstContentTime = performance.now();
    const duration = metric.firstContentTime - metric.startTime;
    log(`First content: ${screenName}`, { duration: `${duration.toFixed(2)}ms` });
  }
}

/**
 * Mark when screen is fully interactive
 * Call this when data is loaded and UI responds
 */
export function endScreenLoad(screenName: string): void {
  const metric = activeScreenLoads.get(screenName);
  if (metric) {
    metric.interactiveTime = performance.now();
    const duration = metric.interactiveTime - metric.startTime;

    metrics.push({
      type: 'screen_load',
      name: screenName,
      duration,
      timestamp: Date.now(),
      metadata: {
        firstContentTime: metric.firstContentTime
          ? metric.firstContentTime - metric.startTime
          : undefined,
      },
    });

    log(`Screen interactive: ${screenName}`, {
      totalDuration: `${duration.toFixed(2)}ms`,
      firstContent: metric.firstContentTime
        ? `${(metric.firstContentTime - metric.startTime).toFixed(2)}ms`
        : 'N/A',
    });

    activeScreenLoads.delete(screenName);
  }
}

/**
 * Measure render time of a specific operation
 */
export function measureRenderTime<T>(operationName: string, operation: () => T): T {
  const startTime = performance.now();
  const result = operation();
  const duration = performance.now() - startTime;

  metrics.push({
    type: 'render',
    name: operationName,
    duration,
    timestamp: Date.now(),
  });

  if (duration > 16) { // Longer than one frame (60fps)
    log(`Slow render: ${operationName}`, { duration: `${duration.toFixed(2)}ms` });
  }

  return result;
}

/**
 * Track WebSocket subscription count per screen
 */
export function trackWebSocketSubscription(
  screenId: string,
  tokenAddresses: string[],
  action: 'subscribe' | 'unsubscribe'
): void {
  if (!wsSubscriptions.has(screenId)) {
    wsSubscriptions.set(screenId, new Set());
  }

  const screenSubs = wsSubscriptions.get(screenId)!;

  if (action === 'subscribe') {
    tokenAddresses.forEach(addr => screenSubs.add(addr));
  } else {
    tokenAddresses.forEach(addr => screenSubs.delete(addr));
  }

  const totalSubs = Array.from(wsSubscriptions.values())
    .reduce((sum, set) => sum + set.size, 0);

  metrics.push({
    type: 'websocket',
    name: `ws_${action}`,
    timestamp: Date.now(),
    metadata: {
      screenId,
      count: tokenAddresses.length,
      screenTotal: screenSubs.size,
      appTotal: totalSubs,
    },
  });

  log(`WebSocket ${action}: ${screenId}`, {
    count: tokenAddresses.length,
    screenTotal: screenSubs.size,
    appTotal: totalSubs,
  });
}

/**
 * Track interaction response time (tap to visual feedback)
 */
export function trackInteraction(interactionName: string, durationMs: number): void {
  metrics.push({
    type: 'interaction',
    name: interactionName,
    duration: durationMs,
    timestamp: Date.now(),
  });

  if (durationMs > 100) { // Target is <100ms per spec
    log(`Slow interaction: ${interactionName}`, { duration: `${durationMs.toFixed(2)}ms` });
  }
}

/**
 * Get all collected metrics
 */
export function getMetrics(): PerformanceMetric[] {
  return [...metrics];
}

/**
 * Get summary of all metrics
 */
export function getMetricsSummary(): Record<string, unknown> {
  const screenLoads = metrics.filter(m => m.type === 'screen_load');
  const avgLoadTime = screenLoads.length > 0
    ? screenLoads.reduce((sum, m) => sum + (m.duration || 0), 0) / screenLoads.length
    : 0;

  const wsMetrics = metrics.filter(m => m.type === 'websocket');
  const currentWsSubs = Array.from(wsSubscriptions.values())
    .reduce((sum, set) => sum + set.size, 0);

  return {
    totalMetrics: metrics.length,
    screenLoads: {
      count: screenLoads.length,
      avgDuration: `${avgLoadTime.toFixed(2)}ms`,
    },
    websocket: {
      events: wsMetrics.length,
      currentSubscriptions: currentWsSubs,
    },
  };
}

/**
 * Clear all metrics (useful for fresh baseline)
 */
export function clearMetrics(): void {
  metrics.length = 0;
  activeScreenLoads.clear();
  wsSubscriptions.clear();
  log('Metrics cleared');
}

/**
 * Print metrics summary to console
 */
export function printMetricsSummary(): void {
  if (DEBUG_ENABLED) {
    console.log('=== PERFORMANCE METRICS SUMMARY ===');
    console.table(getMetricsSummary());
    console.log('=== RECENT METRICS ===');
    console.table(metrics.slice(-10));
    console.log('=== END METRICS ===');
  }
}

/**
 * Custom hook for screen load measurement
 * Usage: useScreenLoadMetrics('MarketScreen')
 */
export function useScreenLoadMetrics(screenName: string) {
  return {
    start: () => startScreenLoad(screenName),
    markFirstContent: () => markFirstContent(screenName),
    end: () => endScreenLoad(screenName),
  };
}

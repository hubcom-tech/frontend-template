/**
 * Performance Dashboard - DEV ONLY
 * Shows real-time navigation metrics automatically tracked via expo-router.
 *
 * No manual instrumentation needed in screens - metrics are collected
 * automatically by intercepting navigation state changes.
 *
 * Displays:
 * - Navigation transition times (target: <300ms good, <500ms acceptable)
 * - Navigation count and averages
 * - Slowest/fastest screens
 * - Recent navigation events with timing
 */

import {
  getNavigationMetrics,
  getNavigationSummary,
  clearNavigationMetrics,
} from '@/lib/navigation-metrics';
import { EXPO_PUBLIC_SHOW_PERFORMANCE_METRICS } from '@/lib/env';
import { memo, useCallback, useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

interface MetricRow {
  label: string;
  value: string;
  status: 'good' | 'warning' | 'bad';
}

// Only render when performance metrics are enabled via env config
const isEnabled = EXPO_PUBLIC_SHOW_PERFORMANCE_METRICS;

export const PerformanceDashboard = memo(function PerformanceDashboard({
  onClose,
}: {
  onClose: () => void;
}) {
  const [refreshKey, setRefreshKey] = useState(0);

  // Auto-refresh every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey((k) => k + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const navSummary = getNavigationSummary();
  const recentMetrics = getNavigationMetrics().slice(-20);

  const handleClear = useCallback(() => {
    clearNavigationMetrics();
    setRefreshKey((k) => k + 1);
  }, []);

  if (!isEnabled) return null;

  const rows: MetricRow[] = [
    {
      label: 'Avg Navigation',
      value: `${navSummary.avgDuration}ms`,
      status: navSummary.avgDuration < 300 ? 'good' : navSummary.avgDuration < 500 ? 'warning' : 'bad',
    },
    {
      label: 'Navigations',
      value: `${navSummary.count}`,
      status: 'good',
    },
    {
      label: 'Slowest',
      value: navSummary.slowest ? `${navSummary.slowest.duration}ms` : 'N/A',
      status: navSummary.slowest
        ? navSummary.slowest.duration < 300
          ? 'good'
          : navSummary.slowest.duration < 500
            ? 'warning'
            : 'bad'
        : 'good',
    },
    {
      label: 'Fastest',
      value: navSummary.fastest ? `${navSummary.fastest.duration}ms` : 'N/A',
      status: 'good',
    },
  ];

  return (
    <View className="absolute inset-0 bg-black/90 z-50 p-4 pt-16">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-lg font-bold">📊 Navigation Metrics</Text>
        <TouchableOpacity onPress={onClose} className="bg-red-500 px-3 py-1 rounded">
          <Text className="text-white font-semibold">Close</Text>
        </TouchableOpacity>
      </View>

      {/* Summary Cards */}
      <View className="flex-row flex-wrap gap-2 mb-4">
        {rows.map((row) => (
          <View
            key={row.label}
            className={`p-3 rounded-lg flex-1 min-w-[45%] ${
              row.status === 'good'
                ? 'bg-green-900'
                : row.status === 'warning'
                  ? 'bg-yellow-900'
                  : 'bg-red-900'
            }`}
          >
            <Text className="text-gray-300 text-xs">{row.label}</Text>
            <Text className="text-white text-xl font-bold">{row.value}</Text>
          </View>
        ))}
      </View>

      {/* Targets */}
      <View className="bg-gray-800 p-3 rounded-lg mb-4">
        <Text className="text-white font-semibold mb-2">🎯 Performance Targets</Text>
        <Text className="text-gray-300 text-xs">• 🟢 Good: &lt;300ms navigation</Text>
        <Text className="text-gray-300 text-xs">• 🟡 Acceptable: 300-500ms</Text>
        <Text className="text-gray-300 text-xs">• 🔴 Slow: &gt;500ms (needs optimization)</Text>
        <Text className="text-gray-300 text-xs mt-1">• Metrics auto-tracked via routing</Text>
      </View>

      {/* Slowest Screen Info */}
      {navSummary.slowest && (
        <View className="bg-gray-800 p-3 rounded-lg mb-4">
          <Text className="text-white font-semibold mb-1">🐌 Slowest Screen</Text>
          <Text className="text-yellow-400 text-sm">
            {navSummary.slowest.screen} ({navSummary.slowest.duration}ms)
          </Text>
        </View>
      )}

      {/* Recent Navigations */}
      <Text className="text-white font-semibold mb-2">📝 Recent Navigations</Text>
      <ScrollView className="flex-1 bg-gray-900 rounded-lg p-2">
        {recentMetrics.length === 0 ? (
          <Text className="text-gray-400 text-center py-4">
            No navigations yet. Navigate around the app to see metrics.
          </Text>
        ) : (
          recentMetrics
            .slice()
            .reverse()
            .map((metric, index) => (
              <View key={index} className="py-2 border-b border-gray-700">
                <View className="flex-row justify-between items-center">
                  <View className="flex-1 mr-2">
                    <Text className="text-gray-300 text-xs" numberOfLines={1}>
                      {metric.fromScreen || '(start)'} → {metric.toScreen}
                    </Text>
                  </View>
                  <Text
                    className={`text-xs font-semibold ${
                      metric.duration < 300
                        ? 'text-green-400'
                        : metric.duration < 500
                          ? 'text-yellow-400'
                          : 'text-red-400'
                    }`}
                  >
                    {metric.duration < 300 ? '🟢' : metric.duration < 500 ? '🟡' : '🔴'}{' '}
                    {metric.duration}ms
                  </Text>
                </View>
              </View>
            ))
        )}
      </ScrollView>

      {/* Actions */}
      <View className="flex-row gap-2 mt-4">
        <TouchableOpacity onPress={handleClear} className="flex-1 bg-gray-700 py-3 rounded-lg">
          <Text className="text-white text-center font-semibold">Clear</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setRefreshKey((k) => k + 1)}
          className="flex-1 bg-blue-600 py-3 rounded-lg"
        >
          <Text className="text-white text-center font-semibold">Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* Refresh indicator */}
      <Text className="text-gray-500 text-xs text-center mt-2">
        Auto-refresh: {refreshKey} | {new Date().toLocaleTimeString()}
      </Text>
    </View>
  );
});

/**
 * Floating button to toggle the dashboard
 */
export const PerformanceDashboardToggle = memo(function PerformanceDashboardToggle() {
  const [isVisible, setIsVisible] = useState(false);

  if (!isEnabled) return null;

  return (
    <>
      {/* Floating toggle button */}
      {!isVisible && (
        <TouchableOpacity
          onPress={() => setIsVisible(true)}
          style={{
            position: 'absolute',
            bottom: 120,
            right: 16,
            backgroundColor: '#9333ea',
            width: 48,
            height: 48,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            elevation: 10,
            zIndex: 9999,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 4,
          }}
        >
          <Text style={{ color: 'white', fontSize: 18 }}>📊</Text>
        </TouchableOpacity>
      )}

      {/* Dashboard overlay */}
      {isVisible && <PerformanceDashboard onClose={() => setIsVisible(false)} />}
    </>
  );
});

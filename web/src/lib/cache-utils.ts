import { LRUCache } from 'lru-cache';
import CryptoJS from 'crypto-js';

/**
 * Simple memoization function with default settings
 * Auto-generates cache key by joining all parameters
 * 
 * @param fn - Function to memoize
 * @param maxSize - Maximum cache size (default: 1000)
 * @returns Memoized function
 */
export function memoized<TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => TReturn,
  maxSize = 1000
): (...args: TArgs) => TReturn {
  return createMemoizedFunction(fn, {
    maxSize,
    keyGenerator: (...args) => {
      // Handle all parameter types safely
      const rawKey = args.map(arg => {
        if (arg === null) return 'null';
        if (arg === undefined) return 'undefined';
        if (typeof arg === 'object') return JSON.stringify(arg);
        return String(arg);
      }).join('|');
      
      // Hash long keys to prevent memory issues and improve lookup performance
      if (rawKey.length > 100) {
        return CryptoJS.MD5(rawKey).toString();
      }
      
      return rawKey;
    }
  });
}

/**
 * Creates a memoized version of a function using LRU cache
 * 
 * @param fn - Function to memoize (must be pure function)
 * @param options - Cache configuration options
 * @returns Memoized function with cache
 * 
 * @example
 * ```typescript
 * const expensiveFunction = (x: number) => {
 *   // Some expensive computation
 *   return x * x * x;
 * };
 * 
 * const memoizedFunction = createMemoizedFunction(expensiveFunction, {
 *   maxSize: 100,
 *   ttl: 1000 * 60 * 5 // 5 minutes
 * });
 * ```
 */
export function createMemoizedFunction<TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => TReturn,
  options: {
    /** Maximum number of cached entries (default: 1000) */
    maxSize?: number;
    /** Time to live in milliseconds (optional) */
    ttl?: number;
    /** Custom key generator function (default: JSON.stringify) */
    keyGenerator?: (...args: TArgs) => string;
  } = {}
): (...args: TArgs) => TReturn {
  const {
    maxSize = 1000,
    ttl,
    keyGenerator = (...args) => JSON.stringify(args)
  } = options;

  // Create LRU cache instance
  const cache = new LRUCache<string, any>({
    max: maxSize,
    ttl: ttl,
    // Optional: clean up resources when items are evicted
    dispose: (value, key) => {
      // console.log(`Cache evicted: ${key}`);
    }
  });

  // Return memoized function
  return (...args: TArgs): TReturn => {
    const cacheKey = keyGenerator(...args);
    
    // Check cache first
    if (cache.has(cacheKey)) {
      return cache.get(cacheKey)!;
    }
    
    // Compute result
    const result = fn(...args);
    
    // Store in cache
    cache.set(cacheKey, result);
    
    return result;
  };
}

/**
 * Simple memoization decorator for class methods
 * 
 * @example
 * ```typescript
 * class MathUtils {
 *   @memoize({ maxSize: 50 })
 *   fibonacci(n: number): number {
 *     if (n <= 1) return n;
 *     return this.fibonacci(n - 1) + this.fibonacci(n - 2);
 *   }
 * }
 * ```
 */
export function memoize(options: { maxSize?: number; ttl?: number } = {}) {
  return function <T extends (...args: any[]) => any>(
    target: any,
    propertyKey: string,
    descriptor: TypedPropertyDescriptor<T>
  ) {
    if (!descriptor.value) return descriptor;
    
    const originalMethod = descriptor.value;
    const memoizedMethod = createMemoizedFunction(originalMethod, options);
    
    descriptor.value = memoizedMethod as T;
    return descriptor;
  };
}

/**
 * Creates a cache instance that can be shared across multiple functions
 * Useful when you want to manage cache manually or share between functions
 * 
 * @example
 * ```typescript
 * const sharedCache = createCache<string, number>({ maxSize: 500 });
 * 
 * function expensiveCalc(input: string): number {
 *   if (sharedCache.has(input)) {
 *     return sharedCache.get(input)!;
 *   }
 *   
 *   const result = performCalculation(input);
 *   sharedCache.set(input, result);
 *   return result;
 * }
 * ```
 */
export function createCache<K, V>(options: {
  maxSize?: number;
  ttl?: number;
} = {}) {
  return new LRUCache<any, any>({
    max: options.maxSize || 1000,
    ttl: options.ttl
  });
}

/**
 * Cache utilities for debugging and monitoring
 */
export const cacheUtils = {
  /**
   * Get cache statistics
   */
  getStats: (cache: LRUCache<any, any>) => ({
    size: cache.size,
    maxSize: cache.max,
    hitRatio: cache.calculatedSize / cache.size // Approximate hit ratio
  }),
  
  /**
   * Clear all caches (useful for testing or memory cleanup)
   */
  clearCache: (cache: LRUCache<any, any>) => {
    cache.clear();
  },
  
  /**
   * Warm up cache with pre-computed values
   */
  warmUpCache: (cache: LRUCache<any, any>, entries: Array<[any, any]>) => {
    entries.forEach(([key, value]) => {
      cache.set(key, value);
    });
  }
};

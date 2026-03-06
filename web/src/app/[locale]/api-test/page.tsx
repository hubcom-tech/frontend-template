'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Play } from 'lucide-react';

// Hooks Imports
import { brandHooks } from '@/features/brand/hooks/useBrand';
import { geoHooks } from '@/features/geo/hooks/useGeo';
import { voucherHooks } from '@/features/voucher/hooks/useVoucher';
import { storeMenuHooks } from '@/features/store-menu/hooks/useStoreMenu';
import { currencyHooks } from '@/features/currency/hooks/useCurrency';
import { attributeHooks } from '@/features/attribute/hooks/useAttribute';
import { blogHooks } from '@/features/blog/hooks/useBlog';
import { rewardHooks } from '@/features/reward/hooks/useReward';
import { walletHooks } from '@/features/wallet/hooks/useWallet';

type TestDefinition = {
    name: string;
    description: string;
    queryResult: any;
};

type FeatureGroup = {
    feature: string;
    description: string;
    tests: TestDefinition[];
};

export default function ApiTestPage() {
    const [expandedFeatures, setExpandedFeatures] = useState<string[]>([]);
    const [selectedTest, setSelectedTest] = useState<string | null>(null);
    const [testResult, setTestResult] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<any>(null);

    // --- Top-Level Hook Invocations (Disabled by default) ---
    // These test the EXACT custom hooks your features use in production
    const brandsQuery = brandHooks.useGetBrands({ enabled: false } as any);
    const storeMenusQuery = storeMenuHooks.useGetStoreMenus({} as any, { enabled: false } as any);
    const storeMenuDetailQuery = storeMenuHooks.useGetStoreMenu('123', { enabled: false } as any);
    const provincesQuery = geoHooks.useGetGeoProvinces({} as any, { enabled: false } as any);
    const districtsQuery = geoHooks.useGetGeoDistricts({} as any, { enabled: false } as any);
    const wardsQuery = geoHooks.useGetGeoWards({} as any, { enabled: false } as any);
    const currenciesQuery = currencyHooks.useGetCurrencies({} as any, { enabled: false } as any);
    const vouchersQuery = voucherHooks.useGetVouchers({} as any, { enabled: false } as any);
    const myVouchersQuery = voucherHooks.useGetMyVouchers({ enabled: false } as any);
    const attributesQuery = attributeHooks.useGetAttributeGroups({} as any, { enabled: false } as any);
    const blogsQuery = blogHooks.useGetBlogs({} as any, { enabled: false } as any);
    const rewardsQuery = rewardHooks.useGetRewards({} as any, { enabled: false } as any);
    const historiesQuery = walletHooks.useGetHistories({} as any, { enabled: false } as any);

    // --- Test Definitions Map ---
    const testGroups: FeatureGroup[] = [
        {
            feature: 'Brand',
            description: 'Brand related endpoints',
            tests: [
                {
                    name: 'getBrands',
                    description: 'Fetch the list of brands configured for the tenant',
                    queryResult: brandsQuery,
                },
            ],
        },
        {
            feature: 'Store Menu',
            description: 'Navigation and structure',
            tests: [
                {
                    name: 'getStoreMenus',
                    description: 'Fetch the list of store menus',
                    queryResult: storeMenusQuery,
                },
                {
                    name: 'getStoreMenu(123)',
                    description: 'Fetch details for a specific menu by customId',
                    queryResult: storeMenuDetailQuery,
                },
            ],
        },
        {
            feature: 'Geo (Locations)',
            description: 'Geography and Address resolution',
            tests: [
                {
                    name: 'getGeoProvinces',
                    description: 'List all provinces',
                    queryResult: provincesQuery,
                },
                {
                    name: 'getGeoDistricts',
                    description: 'List all districts (will be empty if no province selected in real app)',
                    queryResult: districtsQuery,
                },
                {
                    name: 'getGeoWards',
                    description: 'List all wards (will be empty if no district selected in real app)',
                    queryResult: wardsQuery,
                },
            ],
        },
        {
            feature: 'Currency',
            description: 'Money formatting and active currencies',
            tests: [
                {
                    name: 'getCurrencies',
                    description: 'Fetch list of active currencies for the store',
                    queryResult: currenciesQuery,
                },
            ],
        },
        {
            feature: 'Vouchers',
            description: 'Discount and promotional structures',
            tests: [
                {
                    name: 'getVouchers',
                    description: 'Fetch all active vouchers',
                    queryResult: vouchersQuery,
                },
                {
                    name: 'getMyVouchers',
                    description: 'Fetch vouchers belonging to the current user (Note: May fail without Auth Token)',
                    queryResult: myVouchersQuery,
                },
            ],
        },
        {
            feature: 'Attributes',
            description: 'Product variants and attributes',
            tests: [
                {
                    name: 'getAttributeGroups',
                    description: 'Fetch the list of product attributes',
                    queryResult: attributesQuery,
                },
            ],
        },
        {
            feature: 'Blog',
            description: 'News and Articles',
            tests: [
                {
                    name: 'getBlogs',
                    description: 'Fetch list of blog articles',
                    queryResult: blogsQuery,
                },
            ],
        },
        {
            feature: 'Reward',
            description: 'Loyalty features and rewards',
            tests: [
                {
                    name: 'getRewards',
                    description: 'Fetch reward configurations',
                    queryResult: rewardsQuery,
                },
            ],
        },
        {
            feature: 'Wallet',
            description: 'User wallet transaction histories',
            tests: [
                {
                    name: 'getHistories',
                    description: 'Fetch user wallet transactions (Requires Auth Token)',
                    queryResult: historiesQuery,
                },
            ],
        },
    ];

    const toggleFeature = (feature: string) => {
        setExpandedFeatures((prev) =>
            prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
        );
    };

    const handleRunTest = async (test: TestDefinition) => {
        setSelectedTest(test.name);
        setIsLoading(true);
        setError(null);
        setTestResult(null);

        try {
            // Because we passed `{ enabled: false }` to the hook, we trigger the API manually using `.refetch()`
            const result = await test.queryResult.refetch();

            if (result.isError) {
                setError(result.error?.response?.data || result.error?.message || 'Unknown error occurred');
            } else {
                setTestResult(result.data?.data || result.data);
            }
        } catch (err: any) {
            setError(err?.response?.data || err.message || 'Unknown error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-neutral-50 text-neutral-900 font-sans">
            {/* Sidebar: Feature List */}
            <div className="w-1/3 border-r border-neutral-200 bg-white overflow-y-auto flex flex-col">
                <div className="p-4 border-b border-neutral-200 bg-neutral-100 flex items-center justify-between">
                    <div>
                        <h1 className="text-lg font-bold">API Test (Hooks)</h1>
                        <p className="text-xs text-neutral-500 mt-1">Directly executing your custom React Query Hooks</p>
                    </div>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">Synced</span>
                </div>

                <div className="p-2 flex-grow">
                    {testGroups.map((group) => (
                        <div key={group.feature} className="mb-2">
                            <button
                                onClick={() => toggleFeature(group.feature)}
                                className="w-full flex items-center justify-between p-3 bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors text-left"
                            >
                                <div>
                                    <div className="font-semibold text-sm">{group.feature}</div>
                                    <div className="text-xs text-neutral-500">{group.description}</div>
                                </div>
                                {expandedFeatures.includes(group.feature) ? (
                                    <ChevronDown className="w-4 h-4 text-neutral-500" />
                                ) : (
                                    <ChevronRight className="w-4 h-4 text-neutral-500" />
                                )}
                            </button>

                            {expandedFeatures.includes(group.feature) && (
                                <div className="pl-4 pr-2 py-2 space-y-1">
                                    {group.tests.map((test) => {
                                        const isQueryFetching = test.queryResult.isFetching;

                                        return (
                                            <button
                                                key={test.name}
                                                onClick={() => handleRunTest(test)}
                                                className={`w-full text-left p-3 rounded-md border text-sm transition-all flex items-start justify-between group ${selectedTest === test.name
                                                    ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                                                    : 'border-neutral-200 hover:border-blue-300 hover:bg-blue-50/50 bg-white'
                                                    }`}
                                            >
                                                <div>
                                                    <div className="font-medium text-neutral-800 flex items-center">
                                                        {test.name}()
                                                        {isQueryFetching && <span className="ml-2 w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>}
                                                    </div>
                                                    <div className="text-xs text-neutral-500 mt-1">{test.description}</div>
                                                </div>
                                                <Play className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" />
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content: Results View */}
            <div className="flex-1 bg-neutral-900 text-neutral-100 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-neutral-800 bg-neutral-950 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            {selectedTest ? `Testing Hook: ${selectedTest}` : 'Select a hook to execute'}
                        </h2>
                    </div>
                    <div className="flex items-center space-x-2">
                        {isLoading && (
                            <span className="flex items-center text-yellow-400 text-sm font-medium">
                                <span className="animate-spin mr-2 border-2 border-current border-t-transparent rounded-full w-4 h-4"></span>
                                Refetching Query...
                            </span>
                        )}
                        {!isLoading && testResult && (
                            <span className="text-emerald-400 text-sm font-medium flex items-center">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div>
                                Success (Mapped)
                            </span>
                        )}
                        {!isLoading && error && (
                            <span className="text-red-400 text-sm font-medium flex items-center">
                                <div className="w-2 h-2 rounded-full bg-red-400 mr-2"></div>
                                Failed
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex-1 p-6 overflow-y-auto font-mono text-sm leading-relaxed">
                    {!selectedTest && !isLoading && (
                        <div className="h-full flex items-center justify-center text-neutral-500 flex-col">
                            <svg className="w-16 h-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                            Select an API Endpoint Hook from the sidebar to execute it
                        </div>
                    )}

                    {isLoading && (
                        <div className="text-neutral-400 animate-pulse">
                            Awaiting payload from hook refetch...
                        </div>
                    )}

                    {!isLoading && error && (
                        <div>
                            <div className="text-red-400 mb-2 font-bold uppercase tracking-wider text-xs">Error Response</div>
                            <pre className="bg-red-950/50 p-4 rounded-lg border border-red-900/50 overflow-x-auto text-red-200">
                                {JSON.stringify(error, null, 2)}
                            </pre>
                        </div>
                    )}

                    {!isLoading && testResult && (
                        <div className="space-y-4">
                            <div>
                                <div className="text-emerald-500 mb-2 font-bold uppercase tracking-wider text-xs">Response Payload (Hook Data)</div>
                                <pre className="text-emerald-400 bg-neutral-950 p-4 rounded-lg border border-neutral-800 overflow-x-auto">
                                    {JSON.stringify(testResult, null, 2)}
                                </pre>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

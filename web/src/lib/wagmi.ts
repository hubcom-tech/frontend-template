import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
    arbitrum,
    base,
    mainnet,
    optimism,
    polygon
} from 'wagmi/chains';

export const config = getDefaultConfig(
    {
        appName: 'Dex-space',
        projectId: '0a0a3dc6e532219e52a9a803d8e04379',
        chains: [
            mainnet,
            polygon,
            optimism,
            arbitrum,
            base,
            // ...(process.env.NEXT_PUBLIC_ENABLE_TESTNETS === 'true' ? [sepolia] : []),
        ],
        // ssr: true,
    }
);

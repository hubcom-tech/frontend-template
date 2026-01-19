'use client';

import { io, Socket } from 'socket.io-client';
import { NEXT_PUBLIC_WEBSOCKET_URL } from './env';

type Listener = (data: any) => void;

interface LiveFeedListener {
	listenerId: string;
	tokenAddresses: string[];
	listener: Listener;
}

class WebSocketClient {
	private socket: Socket | null = null;
	status: 'connected' | 'disconnected' = 'disconnected';

	transactionListeners: LiveFeedListener[] = [];
	tokenListeners: LiveFeedListener[] = [];

	constructor(private url: string) {
		// Only initialize on client side
		if (typeof window !== 'undefined') {
			this.init();
		}
	}

	private init() {
		if (this.socket || typeof window === 'undefined') return;

		// console.log('ws: Init WebSocket.' + this.url);
		this.socket = io(this.url, {
			transports: ['websocket'],
		});

		this.socket.on('connect', () => {
			// console.log('ws: Connected to WebSocket.' + this.url);
			this.status = 'connected';
		});

		this.socket.on('disconnect', () => {
			// console.log('ws: Disconnected from WebSocket.' + this.url);
			this.status = 'disconnected';
		});

		this.socket.on('error', (error) => {
			// console.error('ws: Error from WebSocket.' + this.url, error);
		});

		this.socket.on('token-update', (data: any) => {
			this.tokenListeners.forEach((listener) => {
				// console.log('client: token-update', listener.listenerId, data);
				listener.listener(data);
			});
		});

		this.socket.on('tx-update', (data: any) => {
			this.transactionListeners.forEach((listener) => {
				// console.log('client: tx-update', listener.listenerId, data);
				listener.listener(data);
			});
		});
	}

	private emit(topic: string, payload: any) {
		if (typeof window === 'undefined') return;
		this.socket?.emit(topic, payload);
	}

	subscribeTransactions(
		listenerId: string,
		tokenAddresses: string[],
		listener: Listener
	) {
		if (typeof window === 'undefined') return;

		const currentListener = this.transactionListeners.find(
			(listener) => listener.listenerId === listenerId
		);
		if (!currentListener) {
			this.transactionListeners.push({ listenerId, tokenAddresses, listener });
		}

		//distinct tokens from all listeners to subscribe
		const distinctTokenAddresses = [
			...new Set(
				this.transactionListeners.flatMap((listener) => listener.tokenAddresses)
			),
		];

		const tokens = distinctTokenAddresses.map((addr) => ({
			contract_address: addr,
		}));

		// console.log('client: emit subscribe-token-tx', tokens);
		this.emit('subscribe-token-tx', { tokens });
	}

	unsubscribeTransactions(listenerId: string) {
		if (typeof window === 'undefined') return;

		const currentListener = this.transactionListeners.find(
			(listener) => listener.listenerId === listenerId
		);
		if (!currentListener) {
			return;
		}

		const distinctTokenAddressesBefore = [
			...new Set(
				this.transactionListeners.flatMap((listener) => listener.tokenAddresses)
			),
		];
		this.transactionListeners = this.transactionListeners.filter(
			(listener) => listener.listenerId !== listenerId
		);
		const distinctTokenAddressesAfter = [
			...new Set(
				this.transactionListeners.flatMap((listener) => listener.tokenAddresses)
			),
		];

		if (
			distinctTokenAddressesBefore.length === distinctTokenAddressesAfter.length
		) {
			return;
		}

		const diffTokenAddresses = distinctTokenAddressesBefore.filter(
			(addr) => !distinctTokenAddressesAfter.includes(addr)
		);
		const tokens = diffTokenAddresses.map((addr) => ({
			contract_address: addr,
		}));

		// console.log('client: emit unsubscribe-token-tx', tokens);
		this.emit('unsubscribe-token-tx', { tokens });
	}

	subscribeTokens(
		listenerId: string,
		tokenAddresses: string[],
		listener: Listener
	) {
		if (typeof window === 'undefined') return;

		const currentListener = this.tokenListeners.find(
			(listener) => listener.listenerId === listenerId
		);
		if (!currentListener) {
			this.tokenListeners.push({ listenerId, tokenAddresses, listener });
		}

		//distinct tokens from all listeners to subscribe
		const distinctTokenAddresses = [
			...new Set(
				this.tokenListeners.flatMap((listener) => listener.tokenAddresses)
			),
		];

		const tokens = distinctTokenAddresses.map((addr) => ({
			contract_address: addr,
		}));

		// console.log('client: emit subscribe-token-info', tokens);
		this.emit('subscribe-token-info', { tokens });
	}

	unsubscribeTokens(listenerId: string) {
		if (typeof window === 'undefined') return;

		const currentListener = this.tokenListeners.find(
			(listener) => listener.listenerId === listenerId
		);
		if (!currentListener) {
			return;
		}

		const distinctTokenAddressesBefore = [
			...new Set(
				this.tokenListeners.flatMap((listener) => listener.tokenAddresses)
			),
		];
		this.tokenListeners = this.tokenListeners.filter(
			(listener) => listener.listenerId !== listenerId
		);
		const distinctTokenAddressesAfter = [
			...new Set(
				this.tokenListeners.flatMap((listener) => listener.tokenAddresses)
			),
		];

		if (
			distinctTokenAddressesBefore.length === distinctTokenAddressesAfter.length
		) {
			return;
		}

		const diffTokenAddresses = distinctTokenAddressesBefore.filter(
			(addr) => !distinctTokenAddressesAfter.includes(addr)
		);
		const tokens = diffTokenAddresses.map((addr) => ({
			contract_address: addr,
		}));

		// console.log('client: emit unsubscribe-token-info', tokens);
		this.emit('unsubscribe-token-info', { tokens });
	}
}

// Create client instance only on client side
let client: WebSocketClient | null = null;

if (typeof window !== 'undefined') {
	client = new WebSocketClient(NEXT_PUBLIC_WEBSOCKET_URL);
}

export default client;

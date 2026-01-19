import { io, Socket } from 'socket.io-client';
import { EXPO_PUBLIC_WEBSOCKET_URL } from './env';

type Listener = (...args: any[]) => void;

class WebSocketClient {
  private socket: Socket | null = null;
  private listeners: Map<string, Listener[]> = new Map();
  
  public status: 'connected' | 'disconnected' | 'connecting' = 'disconnected';

  constructor(private url: string) {
    if (typeof window !== 'undefined') {
      this.init();
    }
  }

  private init() {
    if (this.socket || typeof window === 'undefined') return;

    this.status = 'connecting';
    this.socket = io(this.url, {
      transports: ['websocket'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      this.status = 'connected';
      console.log('WS: Connected');
      this.resubscribeAll();
    });

    this.socket.on('disconnect', () => {
      this.status = 'disconnected';
      console.log('WS: Disconnected');
    });

    this.socket.on('error', (error) => {
      console.error('WS: Error', error);
    });

    // Catch-all for any event we've locally subscribed to
    // Note: socket.io-client doesn't have a wildcard listener by default easily
    // so we rely on the user registering specific events via `on` which calls `socket.on`
  }

  public connect() {
    if (!this.socket) {
      this.init();
    } else if (this.socket.disconnected) {
      this.socket.connect();
    }
  }

  public disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

  /**
   * Subscribe to an event
   */
  public on(event: string, callback: Listener) {
    if (!this.socket) return;

    // Register with socket.io
    this.socket.on(event, callback);

    // Keep track locally for potential resubscription logic or cleanup
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)?.push(callback);
  }

  /**
   * Unsubscribe from an event
   */
  public off(event: string, callback?: Listener) {
    if (!this.socket) return;

    if (callback) {
      this.socket.off(event, callback);
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        this.listeners.set(event, callbacks.filter(cb => cb !== callback));
      }
    } else {
      this.socket.off(event);
      this.listeners.delete(event);
    }
  }

  /**
   * Emit an event to the server
   */
  public emit(event: string, payload: any) {
    if (!this.socket) return;
    this.socket.emit(event, payload);
  }

  private resubscribeAll() {
    // Implement any logic needed to re-establish state on reconnect
    // For standard socket.io events, listeners persist, but if you need to 
    // re-emit subscription packets (like 'subscribe-topic'), do it here.
  }
}

// Singleton instance
let client: WebSocketClient | null = null;

if (typeof window !== 'undefined') {
  client = new WebSocketClient(EXPO_PUBLIC_WEBSOCKET_URL);
}

export default client;

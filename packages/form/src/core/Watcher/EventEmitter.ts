export interface EventListener {
  (data?: any): void;
}

export default class EventEmitter {
  private events: Map<string, Set<EventListener>>;

  constructor() {
    this.events = new Map();
  }

  on(eventName: string, listener: EventListener): () => void {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }

    const listeners = this.events.get(eventName)!;
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.events.delete(eventName);
      }
    };
  }

  once(eventName: string, listener: EventListener): void {
    const wrapper = (data?: any) => {
      listener(data);
      this.off(eventName, wrapper);
    };

    this.on(eventName, wrapper);
  }

  emit(eventName: string, data?: any): void {
    const listeners = this.events.get(eventName);
    if (listeners) {
      listeners.forEach(listener => {
        listener(data);
      });
    }
  }

  off(eventName: string, listener: EventListener): void {
    const listeners = this.events.get(eventName);
    if (listeners) {
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.events.delete(eventName);
      }
    }
  }

  removeAllListeners(eventName?: string): void {
    if (eventName) {
      this.events.delete(eventName);
    } else {
      this.events.clear();
    }
  }

  listenerCount(eventName: string): number {
    const listeners = this.events.get(eventName);
    return listeners ? listeners.size : 0;
  }
}
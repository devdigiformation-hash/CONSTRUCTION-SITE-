type PrefetchListener = (sequenceId: string) => void;

const listeners = new Set<PrefetchListener>();
const requestedPrefetches = new Set<string>();

export function subscribePrefetch(listener: PrefetchListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function triggerSequencePrefetch(sequenceId: string): void {
  if (requestedPrefetches.has(sequenceId)) return;
  requestedPrefetches.add(sequenceId);
  listeners.forEach((fn) => fn(sequenceId));
}

export function resetPrefetchCoordinator(): void {
  requestedPrefetches.clear();
}

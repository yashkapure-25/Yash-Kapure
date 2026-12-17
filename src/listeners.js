// Each mounted interaction owns its listeners, including those on window.
export function listenerGroup() {
  const controller = new AbortController();
  return {
    listen(target, event, handler, options = {}) {
      target.addEventListener(event, handler, {
        ...options,
        signal: controller.signal,
      });
    },
    dispose: () => controller.abort(),
  };
}

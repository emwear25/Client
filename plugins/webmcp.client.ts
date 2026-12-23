/** Offers the shop's tools to AI agents where the browser supports WebMCP */
export default defineNuxtPlugin((nuxtApp) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const modelContext = (document as any).modelContext;
  if (typeof modelContext?.registerTool !== "function") return;

  const router = useRouter();
  const apiBase = useRuntimeConfig().public.apiBase as string;

  nuxtApp.hook("app:mounted", async () => {
    try {
      const { registerWebMcpTools } = await import("~/utils/webmcp");
      await registerWebMcpTools(modelContext, {
        fetchPage: (page) =>
          $fetch(`${apiBase}/api/products`, { query: { limit: 100, page } }),
        open: async (path) => {
          await router.push(path);
          return router.currentRoute.value.path;
        },
      });
    } catch (error) {
      // Experimental browser feature: the shop must work the same without it
      console.warn("[webmcp] tools not registered", error);
    }
  });
});

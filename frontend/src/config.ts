export const backendApiBaseUrls = {
  nestjs: import.meta.env.VITE_NESTJS_API_BASE_URL ?? 'http://localhost:3001',
  springboot: import.meta.env.VITE_SPRINGBOOT_API_BASE_URL ?? 'http://localhost:8081',
} as const;

export const faroUrl = import.meta.env.VITE_FARO_URL ?? 'http://localhost:12347/collect';

interface Window {
  gtag?: (...args: unknown[]) => void
  merchantwidget?: {
    start: (options: { merchant_id: number; position?: string; region?: string }) => void
  }
}

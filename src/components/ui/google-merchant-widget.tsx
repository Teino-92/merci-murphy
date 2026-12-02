'use client'

import Script from 'next/script'

const GOOGLE_MERCHANT_ID = 5806679705

export function GoogleMerchantWidget() {
  return (
    <Script
      id="merchant-widget-script"
      src="https://www.gstatic.com/shopping/merchant/merchantwidget.js"
      strategy="lazyOnload"
      onLoad={() => {
        window.merchantwidget?.start({
          merchant_id: GOOGLE_MERCHANT_ID,
          position: 'RIGHT_BOTTOM',
          region: 'FR',
        })
      }}
    />
  )
}

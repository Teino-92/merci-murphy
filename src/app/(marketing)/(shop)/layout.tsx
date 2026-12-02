import { GoogleMerchantWidget } from '@/components/ui/google-merchant-widget'

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
      <GoogleMerchantWidget />
    </>
  )
}

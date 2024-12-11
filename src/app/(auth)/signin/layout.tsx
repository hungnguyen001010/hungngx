import { Footer } from '../_components/footer'
import { Header } from '../_components/header'

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Header />
      <div className='w-full'>
        {children}
      </div>
    </main>
  )
}

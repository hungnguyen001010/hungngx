import Header from '@/layouts/original/components/Header'
import { Footer } from './_components/footer'
import Menu from '@/components/common/menu'

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Header />
      <div className='w-full'>
        <Menu />
      </div>
      <div className='w-full'>
        {children}
      </div>
      <Footer />
    </main>
  )
}

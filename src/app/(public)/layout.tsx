import Header from '@/layouts/original/components/Header'
import Menu from '@/components/common/menu'
import { Col, Row } from 'antd'
import Sidebar from '@/layouts/original/components/Sidebar'
import Footer from '@/layouts/original/components/Footer'
import HeroSection from '@/layouts/original/components/HeroSection/HeroSection'


export function LayoutMain({ children, hero = false }: { children?: React.ReactNode, hero?: boolean }) {
  return (
    <div className='w-full'>
      <Menu />
      {hero ? (
        <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">
          <HeroSection />
        </div>
      ) : null}
      <Row wrap={false} className='w-full'>
        <Sidebar />
        <Col flex="auto" className='w-full'>
          {children}
        </Col>
      </Row>
    </div>
  )
}

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Header />
      {children}
      <Footer />
    </main>
  )
}

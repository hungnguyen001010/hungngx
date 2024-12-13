import Header from '@/layouts/original/components/Header'
import Menu from '@/components/common/menu'
import { Col, Row } from 'antd'
import Sidebar from '@/layouts/original/components/Sidebar'
import Footer from '@/layouts/original/components/Footer'

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Header />
      <div className='w-full'>
        <Menu />
      </div>
      <Row wrap={false} className='w-full'>
        <Sidebar />
        <Col flex="auto" className='w-full'>
          {children}
        </Col>
      </Row>
      {/* <Footer /> */}
    </main>
  )
}

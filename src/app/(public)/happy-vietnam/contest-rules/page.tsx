
import { getMetaSeo } from '@/utils/metaseo-utils';
import LayoutHappy from '../layout-happy';
import Image from 'next/image';
import anhrule from '@/assests/images/happy-vietnam/anhrule_happy.jpg'
import { ClientCompment } from './client';

export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  const metaSeo = getMetaSeo({});
  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = '' } }: { params: any }) {

  return (
    <LayoutHappy>
      <div className='w-full flex-center'>
        <div className='w-full max-w-[760px] m-0'>
          <div className='w-full h-[200px] relative'>
            <Image src={anhrule} alt="Happy" className='w-full absolute h-[200px] object-cover' />
            <div className='w-full h-full flex-center flex-col absolute mt-5'>
              <p className='finter-h1 text-gray-300'>THỂ LỆ CUỘC THI ẢNH, VIDEO</p>
              <p className='font-merr-hp text-white'>VIỆT NAM HẠNH PHÚC – HAPPY VIETNAM 2024</p>
            </div>
          </div>
          <ClientCompment />
        </div>
      </div>
    </LayoutHappy>
  );
}

import React from 'react';
import Image from 'next/image';
import logo from '../_images/logovietnamvn-300x11.png'
import phone from '@/assests/images/icons/phone.png'
import mail from '@/assests/images/icons/mail.png'
import location from '@/assests/images/icons/location.png'
import zalo from '@/assests/images/icons/zalo.png'
import facebook from '@/assests/images/icons/facebook.png'
import youtube from '@/assests/images/icons/youtube.png'
import instagram from '@/assests/images/icons/instagram.png'
import tiktok from '@/assests/images/icons/tiktok.png'

export function Footer() {
  return (
    <div className='w-full px-[160px] p-10 gap-10 border-t' style={{ width: '100%', overflowX: 'auto', whiteSpace: 'nowrap' }}>
      <div className='flex'>
        <div className='border-r border-gray-300'>
          <Image src={logo} alt="logo" />
          <div className="font-semibold">
            <h3>CỤC THÔNG TIN ĐỐI NGOẠI</h3>
            <h3>- BỘ THÔNG TIN VÀ TRUYỀN THÔNG</h3>
          </div>
          <p className='font-semibold'>Chịu trách nhiệm nội dung</p>
          <p className='text-[#808080]'>Cục trưởng Phạm Anh Tuấn</p>
          <p className='font-semibold'>Trụ sở:</p>
          <div className='flex gap-2 p-1 items-center text-[#808080] mr-[40px]'>
            <Image className='w-4 h-4' src={location} alt='dia chi' />
            <div>
              <p className=''>Tầng 9, Tòa nhà Cục Tần số vô tuyến điện,</p>
              <p className=''> số 115 Trần Duy Hưng, Cầu Giấy, Hà Nội</p>
            </div>
          </div>
          <div className='flex gap-2  p-1 items-center text-[#808080]'>
            <Image className='w-4 h-4' src={phone} alt='(024) 3824 5630' />
            <div>
              (024) 3824 5630 - Fax: (024) 38250546
            </div>
          </div>
          <div className='flex gap-2 p-1 items-center text-[#808080] mt-[16px]'>
            <Image className='w-4 h-4' src={mail} alt='info@vietnam.vn' />
            <div>
              info@vietnam.vn
            </div>
          </div>
        </div>
        <div className='w-full flex justify-around text-[#808080]'>
          <div>
            <ul className="list-none flex flex-col gap-3">
              <li>Events</li>
              <li>Political Activities</li>
              <li>News</li>
              <li>Destination</li>
              <li>Happy Vietnam</li>
              <li>Enterprise</li>
              <li>Figure</li>
              <li>Multimedia</li>
              <li>Data</li>
              <li>Authority of external information</li>
            </ul>
          </div>
          <div>
            <ul className="list-none flex flex-col gap-3">
              <li>Politics</li>
              <li>Economics</li>
              <li>Culture - Society</li>
              <li>Travel</li>
              <li>Science - Technology</li>
              <li>Sports</li>
              <li>World</li>
              <li>Video</li>
              <li>Human Rights</li>
              <li>Border and territory</li>

            </ul>
          </div>
          <div className=''>
            <ul className="list-none flex flex-col gap-3">
              <li className='font-semibold'>Hỗ trợ</li>
              <li>Trung tâm trợ giúp</li>
              <li>Gửi ý kiến phản hồi</li>
            </ul>
          </div>
        </div>
      </div>
      <div className='flex justify-between border-t py-4 mt-12'>
        <p className='text-sm'>Giấy phép số 16/GP-TTĐT do Cục PTTH&TTĐT cấp ngày 21/03/2023</p>
        <div className='flex items-center gap-4'>
          <p>Theo dõi <span className='font-bold text-[#142A6C]'>Vietnam.vn</span> trên</p>
          <Image width={24} height={24} src={facebook} alt="facebook" />
          <Image width={24} height={24} src={zalo} alt="facebook" />
          <Image width={24} height={24} src={instagram} alt="facebook" />
          <Image width={24} height={24} src={youtube} alt="facebook" />
          <Image width={24} height={24} src={tiktok} alt="facebook" />
        </div>
      </div>
    </div>
  );
}
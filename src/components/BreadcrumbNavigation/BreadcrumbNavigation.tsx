'use client'
import { Breadcrumb } from 'antd';
import { ICategory } from '@/models/category';

interface IBreadcrumbNavigationProps {
  categories: ICategory[];
}

function RightIcon() {
  return (
    <svg
      width={17}
      height={16}
      viewBox="0 0 17 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.266 3l5 5-5 5"
        stroke="gray"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const BreadcrumbNavigation = (props: IBreadcrumbNavigationProps) => {
  return (
    <Breadcrumb separator={
      <div className='h-full w-full flex-center'><RightIcon /></div>
    }>
      <Breadcrumb.Item href="/">
        {' '}
        <span className='font-inter-body-2 text-[#142A6C]'>Trang chủ</span>
      </Breadcrumb.Item>
      {props.categories?.length > 1 &&
        <Breadcrumb.Item href={`/catrogry/${props.categories[1].slug}`}>
          <span className='font-inter-body-2 text-[#142A6C]'>{props.categories[1].label}</span>
        </Breadcrumb.Item>
      }
      {props.categories?.length > 0 &&
        <Breadcrumb.Item href={`/catrogry/${props.categories[0].slug}`}>
          {' '}
          <span className='font-inter-body-2 text-[#142A6C]'>{props.categories[0].label}</span>
        </Breadcrumb.Item>
      }
    </Breadcrumb>
  );
};

export default BreadcrumbNavigation;

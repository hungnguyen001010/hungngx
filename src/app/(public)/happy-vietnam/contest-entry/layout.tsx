import { notFound } from 'next/navigation';
import { getAuthorById } from '@/modules/authors/get-author';
import { getMetaSeo } from '@/utils/metaseo-utils';
import { LayoutMain } from '../../layout';
import HeaderHPVN from '../header';
import MenuContestEntry from './menu-contest';

export default async function Page({ children }) {
  return (
    <LayoutMain>
      <div className='w-full'>
        <HeaderHPVN />
        <MenuContestEntry>{children}</MenuContestEntry>
      </div>
    </LayoutMain>
  );
}

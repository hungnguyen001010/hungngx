'use client';

import { useAuth } from '@/providers/auth';
import {
  BookOpenIcon,
  NewspaperIcon,
  PencilSquareIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline';
import HomeIcon from '@heroicons/react/24/outline/HomeIcon';
import { Affix, Col } from 'antd';

const Sidebar = () => {
  const { isMobile } = useAuth();


  if (isMobile) {
    return <></>;
  }

  return (
    <Col flex="none">
      <Affix offsetTop={54} style={{ fontSize: '14px' }}>
        <aside className="bg-white w-22 flex flex-col items-center py-4 shadow-lg border">
          <div className="space-y-[33rem] mt-4 max-h-[100vh]">
            <div className="first-group-icon flex flex-col items-center space-y-6">
              <a href="/">
                <HomeIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
              </a>
              <a href="/data">
                <BookOpenIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
              </a>
              <a href="/category/news/">
                <NewspaperIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
              </a>
            </div>
            <div className="second-group-icon flex flex-col items-center space-y-6">
              <a href="http://chat.vietnam.vn/chat">
                <QuestionMarkCircleIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
              </a>
              <a href="#">
                <PencilSquareIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
              </a>
              <div>
                <p className="text-[#808080]">Powered by </p>
                <a href='https://techcity.cloud/'>Techcity</a>
              </div>
            </div>
          </div>
        </aside>
      </Affix>
    </Col>
  );
};

export default Sidebar;

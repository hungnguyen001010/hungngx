import {
  BookOpenIcon,
  NewspaperIcon,
  PencilSquareIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline';
import HomeIcon from '@heroicons/react/24/outline/HomeIcon';
import { Affix } from 'antd';
import useDevice from '../../../hooks/useDevice';

const Sidebar = () => {
  const { isMobile } = useDevice();

  if (isMobile) {
    return <></>;
  }

  return (
    <Affix offsetTop={54} style={{ fontSize: '14px' }}>
      <aside className="bg-white w-22 flex flex-col items-center py-4 shadow-lg border">
        <div className="space-y-[33rem] mt-4 max-h-[100vh]">
          <div className="first-group-icon flex flex-col items-center space-y-6">
            <a href="#">
              <HomeIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
            </a>
            <a href="#">
              <BookOpenIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
            </a>
            <a href="#">
              <NewspaperIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
            </a>
          </div>
          <div className="second-group-icon flex flex-col items-center space-y-6">
            <a href="#">
              <QuestionMarkCircleIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
            </a>
            <a href="#">
              <PencilSquareIcon className="h-6 w-6 text-gray-400 hover:text-blue-400" />
            </a>
            <div>
              <p className="text-[#808080]">Powered by </p>
              <p>Techcity</p>
            </div>
          </div>
        </div>
      </aside>
    </Affix>
  );
};

export default Sidebar;

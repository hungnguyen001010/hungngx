import { Typography, Button, Flex } from 'antd';
import DatePickerDrawer from './DatePickerDrawer';

const HeaderSection = () => {
  return (
    <Flex
      justify="space-between"
      className='max-w-[1188px] w-full p-4'
    >
      <div className="font-merr-slice text-[#142A6C]" >
        Events
      </div>
      <DatePickerDrawer />
    </Flex>
  );
};

export default HeaderSection;

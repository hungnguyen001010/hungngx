import React from 'react';

interface AwardItemProps {
  medal: string;
  amount: string;
}

export const AwardItem: React.FC<AwardItemProps> = ({ medal, amount }) => {
  return (
    <li>
      <span className="text-base font-semibold leading-6">
        {medal}: {amount}
      </span>
    </li>
  );
};
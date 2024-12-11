'use client';

import { GoChevronDown } from 'react-icons/go';
import Image from 'next/image';
import vietnamflag from '@/assests/images/flags/vietnam.png';
import { Menu, MenuItem, Button } from '@mui/material';
import { useState } from 'react';
import { EnglishIcon } from '../ui/icon/lang/english';
import { useAuth } from '@/providers/auth';

export function ChangeLang() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { isMobile, lang, setLang } = useAuth();

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChangeLang = (lang) => {
    setLang(lang);

    if (typeof window !== 'undefined' && document != null) {
      document.cookie = "vLang=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
      document.cookie = "vLang=" + lang;
    }

    handleClose();
    window.open(location.href, '_self');
  }

  if (isMobile) {
    return <></>;
  }

  return (
    <div className='flex gap-2 items-center font-inter-body-small'>
      {lang == 'en' ?
        <Button onClick={handleClick} style={{ color: '#0B0C0D', width: '150px' }} sx={{ textTransform: 'none' }}>
          <EnglishIcon className='w-6 h-6' alt='English Flag' />
          <span style={{ marginLeft: '10px' }}>English</span>
          <GoChevronDown style={{ marginLeft: '10px' }} />
        </Button>
        :
        <Button onClick={handleClick} style={{ color: '#0B0C0D', width: '150px' }} sx={{ textTransform: 'none' }}>
          <Image className='w-6 h-6' src={vietnamflag} alt='Vietnam Flag' />
          <span style={{ marginLeft: '10px' }}>Việt Nam</span>
          <GoChevronDown style={{ marginLeft: '10px' }} />
        </Button>
      }
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {lang == 'en' ?
          <MenuItem onClick={() => handleChangeLang('vi')} style={{ color: '#0B0C0D', width: '150px' }}>
            <Image className='w-6 h-6' src={vietnamflag} alt='Vietnam Flag' />
            <span style={{ marginLeft: '10px' }}>Việt Nam</span>
          </MenuItem>
          :
          <MenuItem onClick={() => handleChangeLang('en')} style={{ color: '#0B0C0D', width: '150px' }}>
            <EnglishIcon className='w-6 h-6' alt='English Flag' />
            <span style={{ marginLeft: '10px' }}>English</span>
          </MenuItem>
        }

      </Menu>
    </div>
  );
}

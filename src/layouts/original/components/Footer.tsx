import {
  EnvelopeIcon,
  MapIcon,
  MapPinIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';
import FacebookIcon from '../../../components/Icons/FacebookIcon';
import ZaloIcon from '../../../components/Icons/ZaloIcon';
import InstagramIcon from '../../../components/Icons/InstagramIcon';
import TiktokIcon from '../../../components/Icons/TiktokIcon';
import YoutubeIcon from '../../../components/Icons/YoutubeIcon';
import VietNamIcon from '../../../components/Icons/VietNamIcon';

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className="container mx-auto">
        {/* Top Logos Section */}
        <div className="marquee mt-8 mb-8">
          <div className="marquee-content">
            <img
              src="../assets/images/vietnamnet.png"
              alt="Net"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/vietbao.png"
              alt="Viet Bao"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/baotoquoc.png"
              alt="To quoc"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/baonguoilaodong.png"
              alt="Nguoi Lao Dong"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/techcity_logo.png"
              alt="Techcity"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/baodanviet.png"
              alt="Dan Viet"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/vietnamnet.png"
              alt="Net"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/vietbao.png"
              alt="Viet Bao"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/baotoquoc.png"
              alt="To quoc"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/baonguoilaodong.png"
              alt="Nguoi Lao Dong"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/techcity_logo.png"
              alt="Techcity"
              className="h-16 min-w-32"
            />
            <img
              src="../assets/images/baodanviet.png"
              alt="Dan Viet"
              className="h-16 min-w-32"
            />
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="border-t border-gray-300 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-300 py-8">
            {/* Left Section */}
            <div className="border-r border-gray-300">
              <VietNamIcon className="h-16 mb-4" />
              <div className="flex flex-col gap-2">
                <div className="text-sm font-semibold">
                  <p>CỤC THÔNG TIN ĐỐI NGOẠI</p>
                  <p>BỘ THÔNG TIN VÀ TRUYỀN THÔNG</p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">Chịu trách nhiệm nội dung:</p>
                  <p>Cục trưởng Phạm Anh Tuấn</p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">Trụ sở:</p>
                  <div className="text-sm mt-2 flex">
                    <MapPinIcon className="h-6 w-6 mr-2" />
                    <span>
                      Tầng 9, Tòa nhà Cục Tần số vô tuyến điện, số 115 Trần Duy
                      Hưng, Cầu Giấy, Hà Nội
                    </span>
                  </div>
                  <div className="text-sm mt-2 flex items-center">
                    <PhoneIcon className="h-4 w-4 mr-2" />
                    <span>(024) 3824 5630 - Fax: (024) 38250546</span>
                  </div>
                  <div className="text-sm mt-2 flex items-center">
                    <EnvelopeIcon className="h-4 w-4 mr-2" />
                    <span>info@vietnam.vn</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Sections */}
            <div className="col-span-2 grid grid-cols-2 gap-4">
              <ul>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Events
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Political Activities
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    News
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Destination
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Happy Vietnam
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Enterprise
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Figure
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Multimedia
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Data
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Authority of external information
                  </a>
                </li>
              </ul>
              <ul>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Politics
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Economics
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Culture – Society
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Travel
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Science – Technology
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Sports
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    World
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Video
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Human Rights
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Border and territory
                  </a>
                </li>
              </ul>
            </div>

            {/* Support Section */}
            <div>
              <h4 className="text-sm font-semibold mb-2">Hỗ trợ</h4>
              <ul>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Trung tâm trợ giúp
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:text-blue-600">
                    Gửi ý kiến phản hồi
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="flex justify-between items-center mt-8">
            <p className="text-sm">
              Giấy phép số 16/GP-TTĐT do Cục PTTH&TTĐT cấp ngày 21/03/2023
            </p>
            <div className="flex space-x-4">
              <span>
                Theo dõi <span className="font-bold">Vietnam.vn</span> trên
              </span>
              <span className="flex flex-row gap-3">
                <FacebookIcon />
                <ZaloIcon />
                <InstagramIcon />
                <TiktokIcon />
                <YoutubeIcon />
              </span>
              <a href="#" className="text-blue-600">
                <i className="fab fa-zalo"></i>
              </a>
              <a href="#" className="text-blue-600">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-blue-600">
                <i className="fab fa-tiktok"></i>
              </a>
              <a href="#" className="text-blue-600">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

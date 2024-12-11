import { useNavigate } from 'react-router-dom';

const newsItems = [
  {
    image: '../assets/images/tongbithu.png',
    title:
      'Tổng Bí thư, Chủ tịch nước Tô Lâm nói về giai đoạn nước rút kiến tạo kỷ nguyên mới',
    time: '2 hours ago',
    slug: 'lich-cong-bo-diem-chuan-truong-dai-hoc-cong-nghiep-tphcm',
  },
  {
    image: '../assets/images/khanhthanhbienkiniemhcm.png',
    title:
      'Khánh thành Biển kỷ niệm mang tên Chủ tịch Hồ Chí Minh tại Sainte-Adresse',
    time: '3 hours ago',
    slug: 'lich-cong-bo-diem-chuan-truong-dai-hoc-cong-nghiep-tphcm',
  },
  {
    image: '../assets/images/vichunghiadaphuong.png',
    title:
      'Toàn văn phát biểu của Tổng Bí thư, Chủ tịch nước Tô Lâm tại phiên họp "Vì một chủ nghĩa đa phương đổi mới"',
    time: '1 day ago',
    slug: 'lich-cong-bo-diem-chuan-truong-dai-hoc-cong-nghiep-tphcm',
  },
];

const NewsSection = (props: any) => {
  const title = props.title;
  const navigate = useNavigate();

  const handlePostClick = (slug: string) => () => {
    navigate(`/page/${slug}`);
    console.log(slug);
  };
  return (
    <section className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {newsItems.map((news, index) => (
          <div
            key={index}
            className="bg-white shadow rounded overflow-hidden cursor-pointer"
            onClick={handlePostClick(news.slug)}
          >
            <img
              src={news.image}
              alt={news.title}
              className="h-96 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{news.title}</h3>
              <p className="text-sm text-gray-500">{news.time}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;

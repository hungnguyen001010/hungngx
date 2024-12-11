import { Card, Col, Row, Typography } from 'antd';

const { Title } = Typography;

const articles = [
  {
    title: 'Tác phẩm: Mùa Xuân trên đỉnh Fansipan',
    thumbnail: 'https://tinyurl.com/xuantrendinhFan',
  },
  {
    title: 'Tác phẩm: Lễ hội đua thuyền chải Lô',
    thumbnail: 'https://tinyurl.com/thuyenchailo',
  },
  {
    title: "Tác phẩm: The Artist's Look",
    thumbnail: 'https://tinyurl.com/theartistlookpic',
  },
];

const HappyVietNameSection = () => {
  return (
    <div className="h-auto bg-blue-900">
      {/* Header Section */}
      <div className=" py-6">
        <Title level={1} className="text-white text-center font-serif text-3xl">
          Happy VietNam
        </Title>
      </div>

      {/* Main Image Section */}
      <div className="relative">
        <img
          src="https://tinyurl.com/happyvn" // Replace with your background image URL
          alt="Happy VietNam"
          className="w-full h-auto opacity-80 p-2"
        />
        <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
          Tác phẩm Ngày hè
        </h3>
        {/* Articles Section */}
        <div className="absolute bottom-0 left-0 w-full text-white p-4">
          <div className="py-8 px-4">
            <Row gutter={[16, 16]}>
              {articles.map((article, index) => (
                <Col key={index} xs={24} sm={12} md={8}>
                  <Card
                    hoverable
                    cover={
                      <div className="relative">
                        <img
                          alt="thumbnail"
                          src={article.thumbnail}
                          className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute bottom-0 w-full text-white text-xs font-bold bg-opacity-50 p-2">
                          {article.title}
                        </div>
                      </div>
                    }
                    className="shadow-lg bg-transparent"
                    bodyStyle={{ padding: 0 }}
                  />
                </Col>
              ))}
            </Row>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HappyVietNameSection;

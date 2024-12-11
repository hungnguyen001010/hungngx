'use client';

import { Row, Col, Button, Flex } from 'antd';

const OrganizerSection = () => {
  const organizers = [
    {
      name: 'DU LỊCH THÁI NGUYÊN',
      peopleInterested: '756 người quan tâm',
      logo: 'https://media.vietnam.vn/vietnam.vn/2023/07/tienphong.vn_.png',
    },
    {
      name: 'Nông Nghiệp Việt Nam',
      peopleInterested: '756 người quan tâm',
      logo: 'https://media.vietnam.vn/vietnam.vn/2023/07/tienphong.vn_.png',
    },
    {
      name: 'Báo Hà Tĩnh',
      peopleInterested: '756 người quan tâm',
      logo: 'https://media.vietnam.vn/vietnam.vn/2023/07/tienphong.vn_.png',
    },
    {
      name: 'Báo Lao Động',
      peopleInterested: '756 người quan tâm',
      logo: 'https://media.vietnam.vn/vietnam.vn/2023/07/tienphong.vn_.png',
    },
  ];

  return (
    <Flex
      justify="space-between"
      style={{ backgroundColor: '#f8faff' }}
      className='max-w-[1188px] w-full p-4 bg-custom-light-blue flex-col'
    >
      <div style={{ textAlign: 'left', marginBottom: '16px' }}>
        <h3 style={{ margin: '0 0 8px', color: "#142A6C" }} className='font-merr-H2' >Ban tổ chức nổi bật</h3>
        <p style={{ color: '#888' }} className='finter-body2'>
          Theo dõi những người tổ chức từ những sự kiện này và nhận thông báo
          khi họ tạo sự kiện mới.
        </p>
      </div>
      <Row
        gutter={[16, 16]}
        justify="center"
        style={{ width: '100%', margin: '0 auto' }}
      >
        {organizers.map((organizer, index) => (
          <Col key={index} xs={24} sm={12} lg={6} xl={6}>
            <div
              style={{
                // width:'216px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '100%',
                backgroundColor: '#fff',
                borderRadius: '8px',
                padding: '16px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              }}
            >
              <img
                src={organizer.logo}
                alt={organizer.name}
                style={{
                  width: '80px',
                  height: '80px',
                  marginBottom: '12px',
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                  padding: '8px',
                }}
              />
              <div style={{ textAlign: 'center', flex: '1' }}>
                <h4 style={{ margin: '0 0 8px', fontSize: '16px' }}>
                  {organizer.name}
                </h4>
                <div className="text-sm text-gray-500 mt-3" style={{ display: 'flex', alignItems: 'center' }}>
                  <svg
                    width={17}
                    height={17}
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.4999 7.27131C9.82539 7.27131 10.8999 6.1968 10.8999 4.87131C10.8999 3.54583 9.82539 2.47131 8.4999 2.47131C7.17442 2.47131 6.0999 3.54583 6.0999 4.87131C6.0999 6.1968 7.17442 7.27131 8.4999 7.27131Z"
                      fill="#6B7280"
                    />
                    <path
                      d="M2.8999 14.4713C2.8999 11.3785 5.40711 8.87131 8.4999 8.87131C11.5927 8.87131 14.0999 11.3785 14.0999 14.4713H2.8999Z"
                      fill="#6B7280"
                    />
                  </svg>
                  <div>756 người quan tâm</div>
                </div>
              </div>
              <Button type="link" style={{ background: '#DBEAFE' }} size="middle" className='mt-3'>
                Theo dõi
              </Button>
            </div>
          </Col>
        ))}
      </Row>
    </Flex>
  );
};

export default OrganizerSection;

// import VideoCard, {
//   IVideoCardProps,
// } from '../../../components/VideoGallery/VideoCard';

const videos = [
  {
    url: 'https://tinyurl.com/veqnvideo',
    thumbnail: 'https://tinyurl.com/hanoiimg', // Add a thumbnail for the video
    title: 'Hà nội mùa vắng  những cơn mưa',
    description: 'Description for video 1',
  },
  // Add more video objects as needed
];

const Multimedia = () => {
  // const featuredVideoCard = {
  //   videos: [videos[0]],
  //   colSpan: 24,
  //   galleryStyle: '',
  //   cardStyle: '',
  // } as IVideoCardProps;

  return (
    <div className="pt-5">
      <h2 className="text-2xl font-bold mb-4">Multimedia</h2>
      {/* <VideoCard {...featuredVideoCard} /> */}
    </div>
  );
};

export default Multimedia;

'use client';

import HappyVietNamNews from './HappyVietNamNews';
import HighlightPhotosSection from './HighlightPhotoSection';
import PhotoCollectionHappyVNContest from './PhotoCollectionHappyVNContest';
import PhotoHappyVietNamContest from './PhotoHappyVietNamContest';
import PostPage from './PostPage';
import VideoHappyVietNamContest from './VideoHappyVietNamContest';

const LatestNews = () => {
  return (
    <>
      <HighlightPhotosSection />
      <HappyVietNamNews></HappyVietNamNews>
      <PostPage></PostPage>
      <PostPage></PostPage>
      <PhotoCollectionHappyVNContest></PhotoCollectionHappyVNContest>
      <PostPage></PostPage>
      <PostPage></PostPage>
      <PhotoHappyVietNamContest></PhotoHappyVietNamContest>
      <PostPage></PostPage>
      <PostPage></PostPage>
      <VideoHappyVietNamContest></VideoHappyVietNamContest>
      <PostPage></PostPage>
      <PostPage></PostPage>
    </>
  );
};

export default LatestNews;

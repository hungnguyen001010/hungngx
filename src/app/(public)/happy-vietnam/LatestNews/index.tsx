'use client';

import { IHpvnEvent } from '@/models/hpvn';
import HappyVietNamNews from './HappyVietNamNews';
import HighlightPhotosSection from './HighlightPhotoSection';
import PhotoCollectionHappyVNContest from './PhotoCollectionHappyVNContest';
import PhotoHappyVietNamContest from './PhotoHappyVietNamContest';
import PostPage from './PostPage';
import VideoHappyVietNamContest from './VideoHappyVietNamContest';
import { RootState, useAppDispatch } from '@/store/store';
import { useSelector } from 'react-redux';
import { useAuth } from '@/providers/auth';
import { useEffect } from 'react';
import { fetchSubmissionsAsync } from '@/action/happySlice';

const LatestNews = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
  const dispatch = useAppDispatch();
  const { statusUser } = useAuth();
  useEffect(() => {
    if (statusUser == "init" || statusUser == "loading") {
      return;
    }
    // dispatch(fetchSubmissionsAsync({}));
  }, [statusUser, dispatch]);

  return (
    <>
      <HighlightPhotosSection happyEvent={happyEvent} />
      <HappyVietNamNews></HappyVietNamNews>
      {/* <PostPage></PostPage>
      <PostPage></PostPage>
      <PhotoCollectionHappyVNContest></PhotoCollectionHappyVNContest>
      <PostPage></PostPage>
      <PostPage></PostPage>
      <PhotoHappyVietNamContest></PhotoHappyVietNamContest>
      <PostPage></PostPage>
      <PostPage></PostPage>
      <VideoHappyVietNamContest></VideoHappyVietNamContest>
      <PostPage></PostPage>
      <PostPage></PostPage> */}
    </>
  );
};

export default LatestNews;

'use client'
import Image, { StaticImageData } from 'next/image';
import { useRouter } from 'next/navigation'
import bao from '@/assests/images/news/bao-nhan-dan.png';

export default function PostCard(props) {
  const { image, title, authors, slug, publishedOn } = props;
  const router = useRouter()

  const clickPost = () => {
    router.push('/' + slug);
  }
  return (
    <div className="w-full max-w-[352px] flex-grow" onClick={clickPost} style={{ height: '350px' }}>
      <img
        src={"https://vrviet.vn" + image.url}
        alt={image.alt}
        className="w-full h-auto rounded-lg object-cover"
        style={{ height: '250px' }}
      />
      <div className="mt-4">
        <h3 className="text-lg font-bold mb-2" style={{
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxHeight: 50
        }}>{title}</h3>
        <div className="flex items-center gap-2">
          <Image
            src={bao}
            alt="Source Logo"
            className="w-6 h-6 rounded-full"
          />
          <p className="text-sm text-gray-500">{authors[0].firstName}</p>
          <div className="h-2 w-2 bg-black rounded-full" />
          <p className="text-sm text-gray-500">{publishedOn}</p>
        </div>
      </div>
    </div>
  );
}

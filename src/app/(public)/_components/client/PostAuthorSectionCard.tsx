'use client'
import { formatDate } from '@/lib/dayutils';
import { IPost } from '@/models/post';

export const PostAuthorSectionCard = ({ post }: { post: IPost }) => {
    if (!post) {
        return <></>
    }
    return (
        <div className="rounded overflow-hidden mb-4">
            <img
                src={post.thumbUrl || 'https://vrviet.vn/media/ttxvn-o-quan-chuong-resize-5240.jpg'}
                alt={post.title}
                className={`h-[198px] sm:h-[222px] w-full object-cover cursor-pointer rounded-md`}
                onClick={() => { window.open("/" + post.slug, '_self') }}
            />
            <div className="mt-5">
                <h3 className="text-lg font-semibold cursor-pointer cp-hover overflow-hidden" style={{ maxHeight: '60px' }} onClick={() => { window.open("/" + post.slug, '_self') }}>{post.title}</h3>
                <div className="text-sm text-gray-500 flex-items-center gap-2">
                    <img
                        src={post.author?.avatarUrl}
                        style={{ width: '24px', height: '24px', borderRadius: '200px', border: "0.96px solid #D1D5DB" }}
                        alt={post.author?.displayName}
                        className="h-[24px] w-[24px] object-cover cp-hover"
                        onClick={() => { window.open("/authors/" + post.author?.userId, '_self') }}
                    />
                    <div className="cursor-pointer cp-hover max-w-[150px]" style={{ color: "#0B0C0D" }} onClick={() => { window.open("/authors/" + post.author?.userId, '_self') }}>
                        {post.author?.displayName}
                    </div>
                    <span className='cicon sm-hidden'>•</span>
                    <div className='min-w-[80px]'>{formatDate(post.tsUpdated)}</div>
                </div>
            </div>
        </div>
    )
}

'use client'
import { formatDate } from '@/lib/dayutils';

export const SectionCard = ({ post, height = 96 }) => {
    if (!post) {
        return <></>
    }
    return (
        <div className="bg-white shadow rounded overflow-hidden mb-4">
            <img
                src={"https://vrviet.vn" + post.image.url}
                alt={post.image.alt}
                className={`h-${height} w-full object-cover cursor-pointer`}
                onClick={() => { window.open("/" + post.slug, '_self') }}
            />
            <div className="p-6">
                <h3 className="text-lg font-semibold cursor-pointer cp-hover" onClick={() => { window.open("/" + post.slug, '_self') }}>{post.title}</h3>
                <div className="text-sm text-gray-500" style={{ display: 'flex', alignItems: 'center' }}>
                    <img
                        src={"https://vrviet.vn" + post.authors[0].photo.url}
                        style={{ width: '24px', height: '24px', marginRight: '20px', borderRadius: '200px' }}
                        alt={post.authors[0].photo.alt}
                        className="h-96 w-full object-cover cp-hover"
                        onClick={() => { window.open("/authors/" + post.authors[0].userName, '_self') }}
                    />
                    <div className="mr-3 cursor-pointer cp-hover" style={{ color: "#0B0C0D" }} onClick={() => { window.open("/authors/" + post.authors[0].userName, '_self') }}>
                        {post.authors[0].firstName}
                    </div>
                    <div>{formatDate(post.publishedOn)}</div>
                </div>
            </div>
        </div>
    )
}

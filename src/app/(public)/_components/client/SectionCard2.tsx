'use client'
import { formatDate } from '@/lib/dayutils';

export const SectionCard2 = ({ post, height = 96 }) => {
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
                <div className="text-sm text-gray-500" style={{ display: 'flex', alignItems: 'center' }}>
                    <img
                        src={"https://vrviet.vn" + post.authors[0].photo.url}
                        style={{ width: '24px', height: '24px', marginRight: '20px', borderRadius: '200px' }}
                        alt={post.authors[0].photo.alt}
                        className={`h-${height} w-full object-cover cp-hover`}
                        onClick={() => { window.open("/authors/" + post.authors[0].id, '_self') }}
                    />
                    <div className="mr-3 cursor-pointer cp-hover" style={{ color: "#0B0C0D" }} onClick={() => { window.open("/authors/" + post.authors[0].id, '_self') }}>
                        {post.authors[0].firstName}
                    </div>
                </div>
                <h3 className="text-lg font-semibold cursor-pointer cp-hover overflow-hidden" style={{ maxHeight: '82px' }} onClick={() => { window.open("/" + post.slug, '_self') }}>{post.title}</h3>
                <div className="text-sm mt-2" style={{ display: 'flex', alignItems: 'center' }}>
                    <div>{formatDate(post.publishedOn)}</div>
                </div>
                <div className="text-sm text-gray-500 mt-4" style={{ display: 'flex', alignItems: 'center' }}>
                    <div>{'Thái Nguyên'}</div>
                </div>
                <div className="text-sm text-gray-500 mt-4" style={{ display: 'flex', alignItems: 'center' }}>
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
        </div>
    )
}

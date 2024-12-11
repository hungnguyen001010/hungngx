'use client'
import { formatDate } from '@/lib/dayutils';

export const SectionCard3 = ({ post }) => {
    if (!post) {
        return <></>
    }
    return (
        <div className="bg-white overflow-hidden mb-4">
            <img
                src={"https://vrviet.vn" + post.image.url}
                alt={post.image.alt}
                className={`h-[222px] w-full object-cover cursor-pointer rounded-lg`}
                onClick={() => { window.open("/events/" + post.slug, '_self') }}
            />
            <div className="p-3 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <div className="text-sm text-gray-500" style={{ display: 'flex', alignItems: 'center' }}>
                        <img
                            src={"https://vrviet.vn" + post.authors[0].photo.url}
                            style={{ width: '24px', height: '24px', marginRight: '4px', borderRadius: '200px' }}
                            alt={post.authors[0].photo.alt}
                            className={`h-[222px] w-full object-cover cp-hover`}
                            onClick={() => { window.open("/organization/" + post.authors[0].id, '_self') }}
                        />
                        <div className="mr-3 font-inter-body-2 cursor-pointer cp-hover text-[#6B7280]" onClick={() => { window.open("/organization/" + post.authors[0].id, '_self') }}>
                            {post.authors[0].firstName}
                        </div>
                    </div>

                    <h3 className="text-lg font-inter-body-1-strong text-gray-900 cursor-pointer cp-hover overflow-hidden" style={{ maxHeight: '48px' }} onClick={() => { window.open("/events/" + post.slug, '_self') }}>{post.title}</h3>
                    <div className="text-sm  font-inter-body-2-trong text-gray-900" style={{ display: 'flex', alignItems: 'center' }}>
                        <div>{formatDate(post.publishedOn)}</div>
                    </div>
                    <div className="text-sm text-gray-500" style={{ display: 'flex', alignItems: 'center' }}>
                        <div>{'Thái Nguyên'}</div>
                    </div>
                </div>
                <div className="text-sm text-gray-500" style={{ display: 'flex', alignItems: 'center' }}>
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

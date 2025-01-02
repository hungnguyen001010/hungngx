'use client'
import * as React from 'react';
import { CelebrityCardProps, CelebrityGridProps, ImageGridProps } from '@/app/interfaces/types/ipage';
import { formatDate } from '@/lib/dayutils';
import { IPost } from '@/models/post';
import { getS3URL } from '@/utils/url-utils';

interface AuthorProps {
    imageUrl: string;
    name: string;
    role: string;
    onClick?: () => void
}

export const Author: React.FC<AuthorProps> = ({ imageUrl, name, role, onClick }) => {
    return (
        <div className="flex gap-1.5 items-start px-6 w-full text-xs leading-none text-gray-600">
            <img
                onClick={() => onClick ? onClick() : null}
                loading="lazy"
                src={imageUrl}
                alt={`Profile picture of ${name}`}
                className="object-cover shrink-0 self-end -mt-6 w-12 aspect-square rounded-[50px] w-[64px] h-[64px] p-[8px]"
                style={{
                    background: 'white'
                }}
            />
            <div className="grow shrink self-start mt-3 w-[171px]">
                {name} ({role})
            </div>
        </div>
    );
};
export const ImageGrid: React.FC<ImageGridProps> = ({ images: posts }) => {
    return (
        <div className="flex flex-wrap gap-5 w-full min-h-[268px] max-md:max-w-full">
            {posts.map((post, index) => (
                <article key={index} className="flex flex-col bg-white rounded-lg max-w-[283px] cursor-pointer">
                    <img
                        src={"https://vrviet.vn" + post?.image?.url}
                        alt={'Xin chao 123'}
                        className="object-cover flex-1 w-full rounded aspect-[1.68]"
                        onClick={() => { window.open("/" + post.slug, '_self') }}
                    />
                    <div className="flex flex-col w-full h-[100px]">
                        <Author
                            imageUrl={"https://vrviet.vn" + post?.figures[0]?.photo?.url}
                            name={post?.figures[0]?.firstName}
                            role={'Ca sĩ'}
                            onClick={() => { window.open("/authors/" + post?.figures[0]?.slug, '_self') }}
                        />
                        <div className="flex flex-col w-full text-base font-semibold text-gray-900 h-[65px] cursor-pointer" onClick={() => { window.open("/" + post.slug, '_self') }}>
                            <h2 className="overflow-hidden flex-1 shrink gap-2.5 self-stretch w-full">
                                {post?.title}
                            </h2>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}

export const ImageHero = ({ post }: { post: IPost }) => {
    return (
        <div className="flex flex-wrap gap-5 w-full h-[670px] max-md:max-w-full">
            <article className="flex flex-col bg-white rounded-lg max-w-full">
                <img
                    src={post.thumbUrl || 'https://cdn.vietnam.vn/wp-content/uploads/2024/12/307174817-192089496555314-3083091698311674979-n-55633.jpg'}
                    alt={post.title}
                    className={`object-contain w-full rounded aspect-[1.78] h-[670px] max-md:max-w-full object-cover cursor-pointer`}
                    onClick={() => { window.open("/" + post.slug, '_self') }}
                />
                <div className="flex-justify-end flex-col p-[24px] gap-2 h-[670px]" style={{
                    position: 'absolute'

                }}>
                    <div className="flex flex-col text-base font-semibold text-gray-900">
                        <h2 className="overflow-hidden flex-1 shrink gap-2.5 self-stretchfont-inter-28px text-white max-w-[564px] cp-hover"
                            onClick={() => { window.open("/" + post.slug, '_self') }}
                        >
                            {post?.title}
                        </h2>
                    </div>
                    <div className="flex text-sm text-gray-500" style={{ alignItems: 'center' }}>
                        <img
                            src={getS3URL(post.author.avatarUrl)}
                            style={{ width: '24px', height: '24px', marginRight: '20px', borderRadius: '200px' }}
                            alt={post.author.displayName}
                            className="h-[24px] w-[24px] object-cover cp-hover"
                            onClick={() => { window.open("/authors/" + post.author.userName, '_self') }}
                        />
                        <div className="mr-3 cursor-pointer font-inter-body-caption cp-hover text-white" onClick={() => { window.open("/authors/" + post.author.userName, '_self') }}>
                            {post.author.displayName}
                        </div>
                        <div className='font-inter-time text-white'>{formatDate(post.tsPublished)}</div>
                    </div>

                </div>

            </article>
        </div>
    );
}


export const CelebrityCard: React.FC<CelebrityCardProps> = ({ imageUrl, name, role }) => {
    return (
        <div className="flex flex-col flex-1 shrink basis-0">
            <img
                src={imageUrl}
                alt={`${name} - ${role}`}
                className="object-contain self-center max-w-full aspect-square rounded-[68px] shadow-[0px_6px_23px_rgba(20,42,108,0.25)] w-[136px]"
            />
            <div className="mt-4">{`${name} (${role})`}</div>
        </div>
    );
};

export const CelebrityGrid: React.FC<CelebrityGridProps> = ({ celebrities }) => {
    return (
        <div className="flex flex-wrap gap-10 items-start mt-6 w-full text-base font-semibold text-gray-600 max-md:max-w-full">
            {celebrities.map((celebrity, index) => (
                <CelebrityCard key={index} {...celebrity} />
            ))}
        </div>
    );
};

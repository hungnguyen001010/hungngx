import PostCard from '../../../posts/card';

export default async function PostChild({ posts }) {
    return (
        <div className='flex flex-col gap-8'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    posts.map((post, index) => (
                        <PostCard key={index} {...post} />
                    ))
                }
            </div>

        </div>
    );
}
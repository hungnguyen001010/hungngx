'use client';

import Carousel from 'react-material-ui-carousel';
import { Paper, Button } from '@mui/material'
import PostChild from './post-child';

function Item({ item }) {
    return (
        <Paper>
            <PostChild posts={item} />
        </Paper>
    )
}

export default function CarouselPost({ posts, per }) {
    const groupedImages = Array.from({ length: Math.ceil(posts.length / per) }, (_, i) =>
        posts.slice(i * per, (i + 1) * per)
    );
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <Carousel
                duration={10000}
                fullHeightHover={false}
                navButtonsAlwaysVisible={true}
            >
                {
                    groupedImages.map((item, i) => <Item key={i} item={item} />)
                }
            </Carousel>

        </div>
    );
}
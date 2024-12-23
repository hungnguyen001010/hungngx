import { getPostByCategories, getPostByTags, getPostByUsers } from '@/modules/pages/get-post';
import { SectionCard } from './client/SectionCard';
import { SectionCard2 } from './client/SectionCard2';
import React from 'react';

const NewsSection2 = async ({ blockLayout, tags = [], categories = [], users = [] }) => {

  if (blockLayout.populateBy != 'collection' && blockLayout.populateBy != 'issame') {
    return <></>
  }

  if (blockLayout.collectionBy != 'tag' && blockLayout.collectionBy != 'category' && blockLayout.collectionBy != 'user') {
    return <></>
  }

  let posts = [];
  if (blockLayout.populateBy == 'collection') {
    if (blockLayout.collectionBy == 'tag') {
      posts = await getPostByTags(blockLayout.tags.map(e => e.id).join(","), blockLayout.limit);
    } else if (blockLayout.collectionBy == 'category') {
      posts = await getPostByCategories(blockLayout.categories.map(e => e.id).join(","), blockLayout.limit);
    } else if (blockLayout.collectionBy == 'user') {
      posts = await getPostByUsers(blockLayout.users.map(e => e.id).join(","), blockLayout.limit);
    }
  } else if (blockLayout.populateBy == 'issame') {
    if (blockLayout.collectionBy == 'tag') {
      // posts = await getPostByTags(tags.map(e => e.id).join(","), blockLayout.limit);
    } else if (blockLayout.collectionBy == 'category') {
      // posts = await getPostByCategories(categories.map(e => e.id).join(","), blockLayout.limit);
    } else if (blockLayout.collectionBy == 'user') {
      posts = await getPostByUsers(users.map(e => e.id).join(","), blockLayout.limit);
    }
  }

  if (!posts) {
    return (<section className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{blockLayout.introContent[0].children[0].text}
        Không có nội dung nào để show
      </h2>
    </section>
    )
  }


  let idxNext = 0;

  return (
    <section className="container mx-auto p-4 mt-4">
      <h2 className="text-2xl font-bold mb-4" style={{ color: 'white' }}>{"Những sự kiện liên quan"}</h2>
      {blockLayout.layoutBy.layout.map((layout, idx) => {
        if (idx > 0) {
          return (<></>)
        }
        idxNext = idxNext + 1;
        if (layout.blockType != "content") {
          return <div key={idx} className="grid grid-cols-1 md:grid-cols-1 gap-4"> </div>
        }
        if (layout.contentFields.layout == "oneColumn") {
          return (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-1 gap-4">
              <SectionCard post={posts[idxNext - 1]} />
            </div>
          )
        }
        if (layout.contentFields.layout == "twoColumns") {
          idxNext = idxNext + 1;
          return (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SectionCard post={posts[idxNext - 2]} />
              <SectionCard post={posts[idxNext - 1]} />
            </div>
          )
        }
        if (layout.contentFields.layout == "threeColumns") {
          idxNext = idxNext + 2;
          return (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SectionCard post={posts[idxNext - 3]} />
              <SectionCard post={posts[idxNext - 2]} />
              <SectionCard post={posts[idxNext - 1]} />
            </div>
          )
        }

        if (layout.contentFields.layout == "fourColumns") {
          idxNext = idxNext + 3;
          return (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <SectionCard2 event={posts[idxNext - 4]} height={58} />
              <SectionCard2 event={posts[idxNext - 3]} height={58} />
              <SectionCard2 event={posts[idxNext - 2]} height={58} />
              <SectionCard2 event={posts[idxNext - 1]} height={58} />
            </div>
          )
        }

        return <div key={idx} className="grid grid-cols-1 md:grid-cols-1 gap-4"> </div>

      })}
    </section>
  );
};

export default NewsSection2;

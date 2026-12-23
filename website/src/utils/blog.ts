import type { PaginateFunction } from 'astro';
import { getCollection, render } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Post, Taxonomy } from '~/types';
import { APP_BLOG } from '~/config/site';
import { cleanSlug, trimSlash, BLOG_BASE, POST_PERMALINK_PATTERN, CATEGORY_BASE, TAG_BASE } from './permalinks';

const generatePermalink = async ({
  id,
  slug,
  publishDate,
  category,
}: {
  id: string;
  slug: string;
  publishDate: Date;
  category: string | undefined;
}) => {
  const year = String(publishDate.getFullYear()).padStart(4, '0');
  const month = String(publishDate.getMonth() + 1).padStart(2, '0');
  const day = String(publishDate.getDate()).padStart(2, '0');
  const hour = String(publishDate.getHours()).padStart(2, '0');
  const minute = String(publishDate.getMinutes()).padStart(2, '0');
  const second = String(publishDate.getSeconds()).padStart(2, '0');

  const permalink = POST_PERMALINK_PATTERN.replace('%slug%', slug)
    .replace('%id%', id)
    .replace('%category%', category || '')
    .replace('%year%', year)
    .replace('%month%', month)
    .replace('%day%', day)
    .replace('%hour%', hour)
    .replace('%minute%', minute)
    .replace('%second%', second);

  return permalink
    .split('/')
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
};

const getNormalizedPost = async (post: CollectionEntry<'post'>): Promise<Post> => {
  const { id, data } = post;
  const { Content, remarkPluginFrontmatter } = await render(post);

  const {
    publishDate: rawPublishDate = new Date(),
    updateDate: rawUpdateDate,
    title,
    excerpt,
    image,
    tags: rawTags = [],
    category: rawCategory,
    draft = false,
    metadata = {},
  } = data;

  const slug = cleanSlug(id); // cleanSlug(rawSlug.split('/').pop());
  const publishDate = new Date(rawPublishDate);
  const updateDate = rawUpdateDate ? new Date(rawUpdateDate) : undefined;

  const category = rawCategory
    ? {
        slug: cleanSlug(rawCategory),
        title: rawCategory,
      }
    : undefined;

  const tags = rawTags.map((tag: string) => ({
    slug: cleanSlug(tag),
    title: tag.replaceAll('-', ' '),
  }));

  return {
    id: id,
    slug: slug,
    permalink: await generatePermalink({ id, slug, publishDate, category: category?.slug }),

    publishDate: publishDate,
    updateDate: updateDate,

    title: title,
    excerpt: excerpt,
    image: image,

    category: category,

    tags: tags,

    draft: draft,

    metadata,

    Content: Content,
    // or 'content' in case you consume from API

    readingTime: remarkPluginFrontmatter?.readingTime,
  };
};

const load = async function (): Promise<Array<Post>> {
  const posts = await getCollection('post');
  const normalizedPosts = posts.map(async (post) => await getNormalizedPost(post));

  const results = (await Promise.all(normalizedPosts))
    .sort((a, b) => b.publishDate.valueOf() - a.publishDate.valueOf())
    .filter((post) => import.meta.env.DEV || !post.draft);

  return results;
};

let _posts: Array<Post>;

export const blogListRobots = APP_BLOG.list.robots;
export const blogPostRobots = APP_BLOG.post.robots;
export const blogCategoryRobots = APP_BLOG.category.robots;
export const blogTagRobots = APP_BLOG.tag.robots;

export const fetchPosts = async (): Promise<Array<Post>> => {
  if (!_posts) {
    _posts = await load();
  }

  return _posts;
};

export const getStaticPathsBlogList = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!APP_BLOG.isEnabled || !APP_BLOG.list.isEnabled) return [];
  return paginate(await fetchPosts(), {
    params: { blog: BLOG_BASE || undefined },
    pageSize: APP_BLOG.postsPerPage,
  });
};

export const getStaticPathsBlogPost = async () => {
  if (!APP_BLOG.isEnabled || !APP_BLOG.post.isEnabled) return [];
  return (await fetchPosts()).map((post) => ({
    params: {
      blog: post.permalink,
    },
    props: { post },
  }));
};

async function paginateTaxonomy(kind: 'category' | 'tag', paginate: PaginateFunction) {
  if (!APP_BLOG.isEnabled || !APP_BLOG[kind].isEnabled) return [];

  const groups = new Map<string, { term: Taxonomy; posts: Set<Post> }>();
  for (const post of await fetchPosts()) {
    const terms = kind === 'tag' ? post.tags || [] : [post.category];
    for (const term of terms) {
      if (!term || (kind === 'category' && !term.slug)) continue;
      const posts = groups.get(term.slug)?.posts ?? new Set<Post>();
      posts.add(post);
      groups.set(term.slug, { term, posts });
    }
  }

  const base = kind === 'tag' ? TAG_BASE : CATEGORY_BASE;
  return Array.from(groups.values()).flatMap(({ term, posts }) =>
    paginate([...posts], {
      params: { [kind]: term.slug, blog: base || undefined },
      pageSize: APP_BLOG.postsPerPage,
      props: { [kind]: term },
    })
  );
}

export const getStaticPathsBlogCategory = ({ paginate }: { paginate: PaginateFunction }) =>
  paginateTaxonomy('category', paginate);

export const getStaticPathsBlogTag = ({ paginate }: { paginate: PaginateFunction }) =>
  paginateTaxonomy('tag', paginate);

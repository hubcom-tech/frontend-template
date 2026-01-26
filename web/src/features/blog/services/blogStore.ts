import { Blog, CreateBlogDTO, UpdateBlogDTO } from '../types';

const blogs: Blog[] = [
  {
    id: '1',
    title: 'The Future of Web Development',
    excerpt: 'Exploring the latest trends and technologies shaping the web.',
    content: 'Web development is constantly evolving...',
    author: 'Jane Doe',
    date: new Date().toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Tech', 'Web', 'Future'],
  },
  {
    id: '2',
    title: 'Mastering TypeScript',
    excerpt: 'A comprehensive guide to becoming a TypeScript pro.',
    content: 'TypeScript has become the industry standard...',
    author: 'John Smith',
    date: new Date(Date.now() - 86400000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Programming', 'TypeScript', 'Guide'],
  },
  {
    id: '3',
    title: 'UX Design Principles',
    excerpt: 'Key principles for creating intuitive user experiences.',
    content: 'Good UX is invisible...',
    author: 'Alice Johnson',
    date: new Date(Date.now() - 172800000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Design', 'UX', 'Product'],
  },
  {
    id: '4',
    title: 'The Rise of AI',
    excerpt: 'How artificial intelligence is transforming industries.',
    content: 'AI is no longer science fiction...',
    author: 'Bob Wilson',
    date: new Date(Date.now() - 259200000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['AI', 'Tech', 'Future'],
  },
  {
    id: '5',
    title: 'Sustainable Tech',
    excerpt: 'Building a greener future with technology.',
    content: 'Sustainability is a shared responsibility...',
    author: 'Eva Green',
    date: new Date(Date.now() - 345600000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Sustainability', 'Environment', 'Tech'],
  },
  {
    id: '6',
    title: 'Remote Work Culture',
    excerpt: 'Navigating the challenges and benefits of remote work.',
    content: 'Remote work is here to stay...',
    author: 'Chris Brown',
    date: new Date(Date.now() - 432000000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Work', 'Culture', 'Remote'],
  },
  {
    id: '7',
    title: 'Cybersecurity Basics',
    excerpt: 'Protecting your digital assets in a connected world.',
    content: 'Security starts with awareness...',
    author: 'David Lee',
    date: new Date(Date.now() - 518400000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Security', 'Tech', 'Guide'],
  },
  {
    id: '8',
    title: 'Mobile App Trends',
    excerpt: "What's new in the world of mobile applications.",
    content: 'Mobile first is the new standard...',
    author: 'Sarah Jones',
    date: new Date(Date.now() - 604800000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Mobile', 'App', 'Trends'],
  },
  {
    id: '9',
    title: 'Cloud Computing 101',
    excerpt: 'Understanding the basics of cloud infrastructure.',
    content: 'The cloud is powering the internet...',
    author: 'Michael Scott',
    date: new Date(Date.now() - 691200000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Cloud', 'Tech', 'Infrastructure'],
  },
  {
    id: '10',
    title: 'Blockchain Explained',
    excerpt: 'Demystifying blockchain technology and its uses.',
    content: 'Blockchain is more than just crypto...',
    author: 'Satoshi Nakamoto',
    date: new Date(Date.now() - 777600000).toISOString(),
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    tags: ['Blockchain', 'Crypto', 'Tech'],
  },
];

export const getBlogs = () => blogs;

export const getBlogById = (id: string) => blogs.find((b) => b.id === id);

export const createBlog = (blog: CreateBlogDTO) => {
  const newBlog = {
    ...blog,
    id: Math.random().toString(36).substr(2, 9),
    date: new Date().toISOString(),
  };
  blogs.push(newBlog);
  return newBlog;
};

export const updateBlog = (id: string, updates: Partial<UpdateBlogDTO>) => {
  const index = blogs.findIndex((b) => b.id === id);
  if (index === -1) return null;
  blogs[index] = { ...blogs[index], ...updates };
  return blogs[index];
};

export const deleteBlog = (id: string) => {
  const index = blogs.findIndex((b) => b.id === id);
  if (index === -1) return false;
  blogs.splice(index, 1);
  return true;
};

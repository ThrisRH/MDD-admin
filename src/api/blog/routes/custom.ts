export default {
  routes: [
    {
      method: 'GET',
      path: '/blogs/by-title/:title',   
      handler: 'blog.findByTitle',     
      config: {
        auth: false, 
      },
    },
    {
      method: 'GET',
      path: '/blogs/by-slug/:slug',   
      handler: 'blog.findBySlug',     
      config: {
        auth: false, 
      },
    },
  ],
};
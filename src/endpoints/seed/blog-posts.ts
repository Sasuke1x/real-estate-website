import type { Endpoint } from 'payload'

export const seedBlogPosts: Endpoint = {
  path: '/seed-blog-posts',
  method: 'get',
  handler: async (req) => {
    const { payload } = req

    try {
      // Check if blog posts already exist
      const existingPosts = await payload.find({
        collection: 'posts',
        limit: 1,
      })

      if (existingPosts.totalDocs > 0) {
        return Response.json({ message: 'Blog posts already exist' })
      }

      // Create sample blog posts
      const blogPosts = [
        {
          title: '2024 Market Trends: What Buyers Need to Know',
          slug: '2024-market-trends-buyers-guide',
          excerpt: 'Discover the latest trends in the real estate market and how they affect your home buying decisions.',
          content: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      text: 'The 2024 real estate market continues to evolve with new trends that smart buyers should understand. Interest rates, inventory levels, and buyer preferences are all shifting in ways that create both opportunities and challenges.',
                      version: 1,
                    },
                  ],
                  version: 1,
                },
                {
                  type: 'heading',
                  children: [
                    {
                      type: 'text',
                      text: 'Key Market Trends',
                      version: 1,
                    },
                  ],
                  tag: 'h2',
                  version: 1,
                },
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      text: 'Understanding these trends will help you make informed decisions about your next home purchase.',
                      version: 1,
                    },
                  ],
                  version: 1,
                },
              ],
              direction: null as any,
              format: '' as any,
              indent: 0,
              version: 1,
            },
          },
          blogCategory: 'market-updates',
          tags: [
            { tag: 'market trends' },
            { tag: '2024' },
            { tag: 'buyers guide' }
          ],
          featured: true,
          _status: 'published' as const,
          publishedAt: new Date().toISOString(),
        },
        {
          title: 'First-Time Buyer Guide: Tips for Success',
          slug: 'first-time-buyer-guide',
          excerpt: 'Essential tips and strategies for first-time homebuyers to navigate the market with confidence.',
          content: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      text: 'Buying your first home is an exciting milestone, but it can also feel overwhelming. With the right preparation and guidance, you can navigate the process successfully and find the perfect home for your needs and budget.',
                      version: 1,
                    },
                  ],
                  version: 1,
                },
              ],
              direction: null as any,
              format: '' as any,
              indent: 0,
              version: 1,
            },
          },
          blogCategory: 'buyer-tips',
          tags: [
            { tag: 'first time buyers' },
            { tag: 'home buying tips' },
            { tag: 'real estate advice' }
          ],
          featured: true,
          _status: 'published' as const,
          publishedAt: new Date().toISOString(),
        },
        {
          title: 'Selling Your Home: Maximize Your Return',
          slug: 'selling-home-maximize-return',
          excerpt: 'Learn proven strategies to prepare your home for sale and achieve the best possible price.',
          content: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      text: 'When it comes time to sell your home, proper preparation and strategic pricing can make a significant difference in your final sale price. Here are the key strategies that successful sellers use.',
                      version: 1,
                    },
                  ],
                  version: 1,
                },
              ],
              direction: null as any,
              format: '' as any,
              indent: 0,
              version: 1,
            },
          },
          blogCategory: 'seller-tips',
          tags: [
            { tag: 'selling tips' },
            { tag: 'home staging' },
            { tag: 'market value' }
          ],
          featured: true,
          _status: 'published' as const,
          publishedAt: new Date().toISOString(),
        },
      ]

      // Create each blog post
      for (const post of blogPosts) {
        await payload.create({
          collection: 'posts',
          data: post,
        })
      }

      return Response.json({ 
        message: 'Successfully created sample blog posts',
        count: blogPosts.length 
      })

    } catch (error) {
      console.error('Error seeding blog posts:', error)
      return Response.json({ error: 'Failed to seed blog posts' }, { status: 500 })
    }
  },
}

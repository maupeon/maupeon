import nextMDX from '@next/mdx'
import remarkGfm from 'remark-gfm'
import rehypePrism from '@mapbox/rehype-prism'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx'],
  reactStrictMode: true,
  experimental: {
    scrollRestoration: true,
  },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
  },
  // unio.maupeon.com serves Unio's product page (src/pages/app/unio.jsx) at its root.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/',
          has: [{ type: 'host', value: 'unio.maupeon.com' }],
          destination: '/app/unio',
        },
      ],
    }
  },
  async redirects() {
    const legal = ['privacidad', 'terminos', 'soporte', 'ayuda']
    return legal.map((page) => ({
      source: `/${page}`,
      has: [{ type: 'host', value: 'unio.maupeon.com' }],
      destination: `https://maupeon-unio.expo.app/${page}`,
      permanent: false,
    }))
  },
}

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypePrism],
  },
})

export default withMDX(nextConfig)

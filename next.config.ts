/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // 👤 avatar profiles
      { protocol: 'https', hostname: 'i.pravatar.cc', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'randomuser.me', port: '', pathname: '/**' },

      // 🖼️ random post images
      { protocol: 'https', hostname: 'picsum.photos', port: '', pathname: '/**' },

      // 🧭 icons / UI assets
      { protocol: 'https', hostname: 'img.icons8.com', port: '', pathname: '/**' },

      // ☁️ optional for future usage
      { protocol: 'https', hostname: 'res.cloudinary.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', port: '', pathname: '/**' },

      // Placeholder fallback
      { protocol: 'https', hostname: 'via.placeholder.com', port: '', pathname: '/**' },
    ],
  },
  reactStrictMode: true,
};

module.exports = nextConfig;

const nextConfig = {
  trailingSlash: true,
  images: {
    // Next 16 solo permite quality 75 por defecto; el sitio usa 80 y 95.
    qualities: [75, 80, 95],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/academic-programs/usa', destination: '/academic-programs/', permanent: true },
      { source: '/academic-programs/mexico', destination: '/academic-programs/', permanent: true },
      { source: '/academic-programs/colombia', destination: '/academic-programs/', permanent: true },
    ];
  },
};

export default nextConfig;

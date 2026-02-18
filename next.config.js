/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost', 'images.unsplash.com', 'localhost:5000', 'travel-ai-pro-backend.onrender.com'],
        unoptimized: true,
    },
    output: 'export',
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: 'https://travel-ai-pro-backend.onrender.com/api/:path*',
            },
        ]
    },
}

module.exports = nextConfig

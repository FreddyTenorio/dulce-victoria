/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Para las fotos de prueba
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // <--- ¡NUEVO! Para tus fotos reales
      },
    ],
  },
  // Esto aumenta el límite de tamaño de subida (por si la foto es pesada)
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
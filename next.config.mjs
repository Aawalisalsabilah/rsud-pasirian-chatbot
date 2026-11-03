/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Gambar gedung di beranda memakai quality 65; tanpa ini Next.js memunculkan peringatan.
    qualities: [65, 75],
  },
};

export default nextConfig;

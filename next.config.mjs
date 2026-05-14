/** @type {import('next').NextConfig} */
const nextConfig = {
  // TypeScript 빌드 에러 무시 (프로덕션에서는 타입 체크 안 함)
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // 이미지 최적화 비활성화 (Render 환경에서 sharp 문제 해결)
  images: {
    unoptimized: true,
  },
  
  // 프로덕션 환경 최적화
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  
  // 압축 활성화
  compress: true,
  
  // 간단한 라우트 구조
  reactStrictMode: true,

  // 정적 export 활성화 (Node.js 런타임 전환을 위해)
  output: 'export',
  trailingSlash: true,
}

export default nextConfig


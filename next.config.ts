// // // 📍 파일 경로: next.config.ts
// // import type { NextConfig } from 'next'

// // const nextConfig: NextConfig = {
// //   output: 'export',        // GitHub Pages용 정적 사이트 생성
// //   distDir: 'out',         // 'docs' 대신 'out' 사용 (GitHub Pages 기본값)
// //   trailingSlash: true,    // URL 끝에 슬래시 추가
// //   images: {
// //     unoptimized: true     // GitHub Pages에서 이미지 최적화 비활성화
// //   },
// //   // GitHub Pages의 basePath 설정 (저장소명이 username.github.io가 아닌 경우만)
// //   // basePath: '/repository-name',  // 필요시 주석 해제
  
// //   webpack: (config, { isServer }: { isServer: boolean }) => {
// //     if (!isServer) {
// //       config.resolve.fallback = {
// //         ...config.resolve.fallback,
// //         fs: false,           // 클라이언트에서 fs 모듈 비활성화
// //       }
// //     }
// //     return config
// //   }
// // }

// // export default nextConfig


// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   // output: 'export',
//   // distDir: 'docs',  // 기존 docs 폴더 유지
//   trailingSlash: true,
//   images: {
//     unoptimized: true
//   },
//   // eslint 및 TypeScript 빌드 에러 무시 (GitHub Pages 배포용)
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   typescript: {
//     ignoreBuildErrors: true,
//   }
// }

// export default nextConfig


import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  productionBrowserSourceMaps: false,

  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 60,
    // 최대 1080px이면 화면 폭 이미지(상세 대표 사진 · 전체 폭 이미지)가 레티나에서 2배 넘게 늘어나 흐려짐 → Next 기본값으로
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  compiler: {
    removeConsole: true,
  },

  // 폴더명을 헤더 메뉴(Work · Blog)에 맞춰 바꾼 뒤, 예전 주소(이력서·외부 링크)는 새 주소로 영구 이동
  async redirects() {
    return [
      { source: '/project', destination: '/work', permanent: true },
      { source: '/project/:path*', destination: '/work/:path*', permanent: true },
      { source: '/article', destination: '/blog', permanent: true },
      { source: '/article/:path*', destination: '/blog/:path*', permanent: true },
    ]
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig

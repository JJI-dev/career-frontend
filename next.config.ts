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
  // 프로덕션 서버 모드 (export 제거!)
  reactStrictMode: true,
  trailingSlash: true,
  
  // 메모리 최적화 - 핵심!
  productionBrowserSourceMaps: false,
  
  // 이미지 최적화 켜기
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 60,
    deviceSizes: [640, 750, 1080],
    imageSizes: [16, 32, 48],
  },
  
  // 프로덕션에서 console 제거
  compiler: {
    removeConsole: true,
  },
  
  // 빌드 최적화
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
      
      // 청크 최적화
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: false,
            vendors: false,
            commons: {
              name: 'commons',
              chunks: 'all',
              minChunks: 2,
            },
          },
        },
        minimize: true,
      }
    }
    
    return config
  },

}

export default nextConfig

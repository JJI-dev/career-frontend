module.exports = {
  apps: [
    {
      name: 'career-app',
      script: 'npm',
      // script: 'node',
      // script: '/usr/bin/node',
      // script: '/usr/bin/env',
      // script: '/home/ubuntu/dev/career-frontend/node_modules/.bin/next',
      // script: '/home/ubuntu/dev/career-frontend/node_modules/.bin/next',
      // script: '/home/ubuntu/dev/career-frontend/node_modules/.bin/next',
      args: 'start',
      // args: [
      //   // 디버그 플래그를 args의 첫 번째 요소로 전달
      //   '--inspect=0.0.0.0:9229',
      //   // 실제 Next.js 실행 스크립트 경로 (npm start 대신)
      //   '/home/ubuntu/dev/career-frontend/node_modules/.bin/next', 
      //   'start',
      //   '--port', 
      //   '3003'
      // ],
      // args: 'start -- --inspect=0.0.0.0:9229',
      // args: '/home/ubuntu/dev/career-frontend/node_modules/.bin/next start --inspect=0.0.0.0:9229 -p 3003',
      // args: 'start --inspect=0.0.0.0:9229 --port 3003',
      // args: '/home/ubuntu/dev/career-frontend/node_modules/.bin/next start --port 3003', // Next.js 실행
      // args: 'start --port 3003',
      // args: [
      //   'NODE_OPTIONS=--inspect=0.0.0.0:9229', // 환경 변수 설정
      //   '/home/ubuntu/dev/career-frontend/node_modules/.bin/next', 
      //   'start',
      //   '--port', 
      //   '3003'
      // ],
      // args: 'start -p 3003',
      max_memory_restart: '100M',
      node_args: '--max-old-space-size=80',
      cwd: '/home/ubuntu/dev/career-frontend',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3003,
        // NODE_OPTIONS: '--inspect=0.0.0.0:9229' // NODE_OPTIONS 환경 변수를 사용하여 디버그 포트 강제 할당
      },
      error_file: '/home/ubuntu/dev/career-frontend/logs/pm2-error.log',
      out_file: '/home/ubuntu/dev/career-frontend/logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      min_uptime: '10s',
      max_restarts: 10,
      restart_delay: 4000
    }
  ]
};


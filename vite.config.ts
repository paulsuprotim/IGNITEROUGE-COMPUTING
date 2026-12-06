import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, loadEnv, Plugin} from 'vite';

function audioUploadPlugin(): Plugin {
  return {
    name: 'audio-upload-server',
    configureServer(server) {
      server.middlewares.use('/api/upload-boot-sound', (req, res) => {
        if (req.method === 'POST') {
          const chunks: Buffer[] = [];
          req.on('data', (chunk: Buffer) => chunks.push(chunk));
          req.on('end', () => {
            const buffer = Buffer.concat(chunks);
            const publicDir = path.resolve(__dirname, 'public');
            if (!fs.existsSync(publicDir)) {
              fs.mkdirSync(publicDir, { recursive: true });
            }
            
            // Write exact binary file as both .mp3 and .wav so all browsers play it perfectly
            fs.writeFileSync(path.resolve(publicDir, 'igniterogue-boot.mp3'), buffer);
            fs.writeFileSync(path.resolve(publicDir, 'igniterouge-boot.mp3'), buffer);
            fs.writeFileSync(path.resolve(publicDir, 'boot.mp3'), buffer);
            fs.writeFileSync(path.resolve(publicDir, 'igniterogue-boot.wav'), buffer);
            fs.writeFileSync(path.resolve(publicDir, 'igniterouge-boot.wav'), buffer);
            
            const distDir = path.resolve(__dirname, 'dist');
            if (fs.existsSync(distDir)) {
              fs.writeFileSync(path.resolve(distDir, 'igniterogue-boot.mp3'), buffer);
              fs.writeFileSync(path.resolve(distDir, 'igniterouge-boot.mp3'), buffer);
              fs.writeFileSync(path.resolve(distDir, 'boot.mp3'), buffer);
              fs.writeFileSync(path.resolve(distDir, 'igniterogue-boot.wav'), buffer);
              fs.writeFileSync(path.resolve(distDir, 'igniterouge-boot.wav'), buffer);
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true, size: buffer.length }));
          });
        } else {
          res.writeHead(405);
          res.end();
        }
      });
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), audioUploadPlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});

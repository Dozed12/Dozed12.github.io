import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const cvFiles = [
  {
    src: '../CV-FranciscoMoreira-November2026.pdf',
    dest: 'public/cvs/CV-FranciscoMoreira-November2026.pdf',
  },
  {
    src: '../CV - Francisco Moreira - Unity Developer.pdf',
    dest: 'public/cvs/CV-Francisco-Moreira-Unity-Developer.pdf',
  },
];

function syncCvPdfsPlugin() {
  const copyPdfs = () => {
    const outDir = path.resolve(__dirname, 'public/cvs');
    fs.mkdirSync(outDir, { recursive: true });
    for (const file of cvFiles) {
      const srcPath = path.resolve(__dirname, file.src);
      const destPath = path.resolve(__dirname, file.dest);
      if (fs.existsSync(srcPath) && !fs.existsSync(destPath)) {
        try {
          fs.copyFileSync(srcPath, destPath);
        } catch {
          // Ignore if already present or locked
        }
      }
    }
  };

  return {
    name: 'sync-cv-pdfs',
    buildStart() {
      copyPdfs();
    },
    configureServer() {
      copyPdfs();
    },
  };
}

export default defineConfig({
  plugins: [react(), syncCvPdfsPlugin()],
  base: './',
});

const fs = require('fs/promises');
const path = require('path');

async function copyDir(src, dest) {
  await fs.rm(dest, { recursive: true, force: true });
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function main() {
  const root = path.resolve(__dirname, '..');
  const src = path.join(root, 'dist');
  const dest = path.join(root, 'backend', 'dist');

  try {
    await copyDir(src, dest);
    console.log('Copied dist to backend/dist');
  } catch (error) {
    console.error('Failed to copy dist to backend/dist:', error);
    process.exit(1);
  }
}

main();

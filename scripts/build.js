#!/usr/bin/env node

/**
 * Build Script for Dragon Notes
 * Minifies CSS and JS for production deployment
 */

const fs = require('fs');
const path = require('path');

// Create dist directory if it doesn't exist
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

console.log('🐉 Dragon Build Process Started\n');

// Simple CSS minification (remove comments and extra whitespace)
function minifyCSS(content) {
  return content
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
    .replace(/\s+/g, ' ') // Collapse whitespace
    .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around special chars
    .trim();
}

// Simple JS minification (remove comments and extra whitespace)
function minifyJS(content) {
  return content
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
    .replace(/\/\/.*$/gm, '') // Remove line comments
    .replace(/\s+/g, ' ') // Collapse whitespace
    .replace(/\s*([{}();:,])\s*/g, '$1') // Remove spaces around special chars
    .trim();
}

// Process CSS
const cssDir = path.join(__dirname, 'assets', 'css');
const cssDistDir = path.join(distDir, 'assets', 'css');
if (!fs.existsSync(cssDistDir)) {
  fs.mkdirSync(cssDistDir, { recursive: true });
}

fs.readdirSync(cssDir).forEach(file => {
  if (file.endsWith('.css')) {
    const input = path.join(cssDir, file);
    const output = path.join(cssDistDir, file);
    const content = fs.readFileSync(input, 'utf8');
    const minified = minifyCSS(content);
    fs.writeFileSync(output, minified);
    console.log(`✓ Minified: ${file}`);
  }
});

// Process JS
const jsDir = path.join(__dirname, 'assets', 'js');
const jsDistDir = path.join(distDir, 'assets', 'js');
if (!fs.existsSync(jsDistDir)) {
  fs.mkdirSync(jsDistDir, { recursive: true });
}

fs.readdirSync(jsDir).forEach(file => {
  if (file.endsWith('.js')) {
    const input = path.join(jsDir, file);
    const output = path.join(jsDistDir, file);
    const content = fs.readFileSync(input, 'utf8');
    const minified = minifyJS(content);
    fs.writeFileSync(output, minified);
    console.log(`✓ Minified: ${file}`);
  }
});

// Copy HTML files
const copyHTML = (src, dest) => {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  fs.readdirSync(src).forEach(file => {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);
    if (fs.statSync(srcPath).isDirectory()) {
      copyHTML(srcPath, destPath);
    } else if (file.endsWith('.html')) {
      fs.copyFileSync(srcPath, destPath);
    }
  });
};

copyHTML(__dirname, distDir);
console.log(`✓ Copied HTML files`);

console.log('\n✅ Build complete! Files ready in ./dist/\n');

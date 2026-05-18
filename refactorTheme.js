const fs = require('fs');
const path = require('path');

const directory = path.join(__dirname, 'frontend/src');

const replacements = [
  { regex: /text-white\/[0-9]+/g, replacement: 'text-surface-muted' },
  { regex: /text-white/g, replacement: 'text-surface-text' },
  { regex: /rgba\(255,255,255,0\.[0-9]+\)/g, replacement: 'rgba(0,0,0,0.05)' },
  { regex: /rgba\(255,255,255,0\)/g, replacement: 'transparent' },
  { regex: /rgba\(20,184,166,0\.[0-9]+\)/g, replacement: 'rgba(20,184,166,0.1)' },
  { regex: /background: '#161627'/g, replacement: "background: '#ffffff'" },
  { regex: /color: '#fff'/g, replacement: "color: '#1e293b'" },
  // Dashboard background gradients
  { regex: /linear-gradient\(#14b8a6, #10b981\)/g, replacement: "linear-gradient(#2dd4bf, #14b8a6)" },
  // Hex colors to orange for accents
  { regex: /#10b981/g, replacement: "#ea580c" }, // Replace emerald with orange
  { regex: /#f59e0b/g, replacement: "#fb923c" }, // Lighter orange
  { regex: /bg-surface-dark/g, replacement: "bg-surface-bg" },
];

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    try {
      filelist = walkSync(dirFile, filelist);
    } catch (err) {
      if (err.code === 'ENOTDIR' || err.code === 'EBADF') {
        if (dirFile.endsWith('.jsx') || dirFile.endsWith('.js')) {
          filelist.push(dirFile);
        }
      }
    }
  });
  return filelist;
};

const files = walkSync(directory);
let updatedFiles = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;
  
  replacements.forEach(({ regex, replacement }) => {
    content = content.replace(regex, replacement);
  });
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    updatedFiles++;
    console.log(`Updated: ${file}`);
  }
});

console.log(`\nSuccessfully updated ${updatedFiles} files for light theme.`);

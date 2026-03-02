const fs = require('fs');
const path = require('path');

const EXCLUDE_DIRS = ['node_modules', '.git', 'dist', '.next', 'build'];
const EXCLUDE_FILES = ['project_context.txt', 'generate_context.cjs', 'package-lock.json', '.DS_Store'];

function getFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (!EXCLUDE_DIRS.includes(file)) {
        getFiles(filePath, fileList);
      }
    } else {
      if (!EXCLUDE_FILES.includes(file)) {
        fileList.push(filePath);
      }
    }
  });
  return fileList;
}

function generateContext() {
  const projectDir = process.cwd();
  const allFiles = getFiles(projectDir);
  let context = '';

  allFiles.forEach(filePath => {
    const relativePath = path.relative(projectDir, filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    
    context += `\n--- ${relativePath} ---\n`;
    context += content;
    context += `\n`;
  });

  fs.writeFileSync('project_context.txt', context);
  console.log('Successfully generated project_context.txt');
}

generateContext();

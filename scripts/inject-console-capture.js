const fs = require('fs');
const path = require('path');
const glob = require('glob');

function injectConsoleCapture() {
  console.log('Injecting console capture script into HTML files...');
  
  // Find all HTML files in the build output
  const htmlFiles = glob.sync('**/*.html', { cwd: 'out' });
  
  if (htmlFiles.length === 0) {
    console.log('No HTML files found in out directory');
    return;
  }
  
  const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
  
  htmlFiles.forEach(file => {
    const filePath = path.join('out', file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if script is already injected
    if (content.includes('dashboard-console-capture.js')) {
      console.log(`Console capture script already present in ${file}`);
      return;
    }
    
    // Inject script before closing head tag
    if (content.includes('</head>')) {
      content = content.replace('</head>', `  ${scriptTag}\n</head>`);
      fs.writeFileSync(filePath, content);
      console.log(`Console capture script injected into ${file}`);
    } else {
      console.log(`Could not find </head> tag in ${file}`);
    }
  });
  
  console.log('Console capture script injection completed');
}

// Run the injection
try {
  injectConsoleCapture();
} catch (error) {
  console.error('Error injecting console capture script:', error);
  process.exit(1);
}
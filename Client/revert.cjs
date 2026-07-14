const fs = require('fs');
const path = require('path');

const walk = (dir) => {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.jsx') || file.endsWith('.js') || file.endsWith('.css')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('c:\\RVSKVV-REPO\\Client\\src');

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    let original = content;
    
    // Revert backgrounds
    content = content.replace(/bg-gradient-to-br from-\[#3E7A4F\] to-\[#2E6B5E\]/g, 'bg-[#112a03]');
    content = content.replace(/bg-gradient-to-r from-\[#3E7A4F\] to-\[#2E6B5E\]/g, 'bg-[#112a03]');
    
    // Revert hovers
    content = content.replace(/hover:from-\[#2E6B5E\] hover:to-\[#1e4a40\]/g, 'hover:bg-[#1a4005]');
    
    // Revert text, border, rings
    content = content.replace(/text-\[#2E6B5E\]/g, 'text-[#112a03]');
    content = content.replace(/border-\[#2E6B5E\]/g, 'border-[#112a03]');
    content = content.replace(/ring-\[#2E6B5E\]/g, 'ring-[#112a03]');
    
    // Handle cases where from/to was used explicitly
    content = content.replace(/from-\[#3E7A4F\]/g, 'from-[#112a03]');
    content = content.replace(/to-\[#2E6B5E\]/g, 'to-[#112a03]');
    content = content.replace(/from-\[#3E7A4F\]\/90/g, 'from-[#112a03]/90');
    content = content.replace(/to-\[#2E6B5E\]\/40/g, 'to-[#112a03]/40');

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Reverted ${file}`);
    }
});

console.log('Revert complete.');

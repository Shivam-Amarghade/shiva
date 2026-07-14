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
    
    // Revert full background gradient classes to bg-[#112a03]
    content = content.replace(/bg-gradient-to-br from-\[#22C55E\] to-\[#14B8A6\]\/10/g, 'bg-[#112a03]/10');
    content = content.replace(/bg-gradient-to-br from-\[#22C55E\] to-\[#14B8A6\]/g, 'bg-[#112a03]');
    content = content.replace(/bg-gradient-to-r from-\[#22C55E\] to-\[#14B8A6\]/g, 'bg-[#112a03]');
    content = content.replace(/bg-gradient-to-br from-\[#3E7A4F\] to-\[#2E6B5E\]/g, 'bg-[#112a03]');
    content = content.replace(/bg-gradient-to-r from-\[#3E7A4F\] to-\[#2E6B5E\]/g, 'bg-[#112a03]');

    // Revert hover gradients to hover:bg-[#1a4005]
    content = content.replace(/hover:from-\[#14B8A6\] hover:to-\[#0F766E\]/g, 'hover:bg-[#1a4005]');
    content = content.replace(/hover:from-\[#2E6B5E\] hover:to-\[#1e4a40\]/g, 'hover:bg-[#1a4005]');
    
    // Revert all specific text, border, ring colors back to #112a03
    const colorCodes = ['#22C55E', '#14B8A6', '#3E7A4F', '#2E6B5E', '#0F766E'];
    colorCodes.forEach(color => {
        const escaped = color.replace('#', '\\#');
        
        const regexText = new RegExp(`text-\\[${escaped}\\]`, 'g');
        const regexBorder = new RegExp(`border-\\[${escaped}\\]`, 'g');
        const regexRing = new RegExp(`ring-\\[${escaped}\\]`, 'g');
        const regexFrom = new RegExp(`from-\\[${escaped}\\]`, 'g');
        const regexTo = new RegExp(`to-\\[${escaped}\\]`, 'g');

        content = content.replace(regexText, 'text-[#112a03]');
        content = content.replace(regexBorder, 'border-[#112a03]');
        content = content.replace(regexRing, 'ring-[#112a03]');
        content = content.replace(regexFrom, 'from-[#112a03]');
        content = content.replace(regexTo, 'to-[#112a03]');
    });

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Reverted ${file}`);
    }
});

console.log('Revert complete.');

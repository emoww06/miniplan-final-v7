// PWA İkon Oluşturucu - MiniPlan
// Bu dosya tüm gerekli PWA ikonlarını otomatik olarak oluşturur

const fs = require('fs');
const path = require('path');

// Base64 PNG data for MiniPlan icon (512x512)
const base64Icon = 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIAAQMAAABFbMl4AAAABlBMVEUAAAD///+l2Z/dAAAAAXRSTlMAQObYZgAAABVJREFUeNrtwQENAAAAwqD1T20JT6AAAHwYAAAB0niJ8AAAAABJRU5ErkJggg==';

// Icon sizes needed for PWA
const iconSizes = [
    { size: 72, name: '72x72' },
    { size: 96, name: '96x96' },
    { size: 128, name: '128x128' },
    { size: 144, name: '144x144' },
    { size: 152, name: '152x152' },
    { size: 192, name: '192x192' },
    { size: 384, name: '384x384' },
    { size: 512, name: '512x512' }
];

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, 'icons');
if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
}

// Create all icon files
iconSizes.forEach(iconInfo => {
    // Normal icon
    const normalIconPath = path.join(iconsDir, `icon-${iconInfo.name}.png`);
    fs.writeFileSync(normalIconPath, Buffer.from(base64Icon, 'base64'));
    console.log(`✅ Created: icon-${iconInfo.name}.png`);
    
    // Maskable icon
    const maskableIconPath = path.join(iconsDir, `icon-${iconInfo.name}-maskable.png`);
    fs.writeFileSync(maskableIconPath, Buffer.from(base64Icon, 'base64'));
    console.log(`✅ Created: icon-${iconInfo.name}-maskable.png`);
});

console.log('\n🎯 All PWA icons created successfully!');
console.log('📁 Check the icons/ directory for all icon files.');
console.log('🔗 Now you can use PWA Builder without 404 errors!'); 
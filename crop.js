const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, 'src', 'app', 'about', 'tushar_photo.jpg');
const outputPath = path.join(__dirname, 'src', 'app', 'about', 'tushar_face.jpg');

async function cropFace() {
  try {
    console.log('Reading image...');
    await sharp(inputPath)
      .resize({
        width: 400,
        height: 400,
        fit: sharp.fit.cover,
        position: sharp.strategy.attention // Smart crop focusing on focal points (like faces)
      })
      .toFile(outputPath);
    console.log('Cropped successfully to:', outputPath);
  } catch (error) {
    console.error('Error cropping image:', error);
  }
}

cropFace();

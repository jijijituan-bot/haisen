import { FetchClient, Config } from 'coze-coding-dev-sdk';
import https from 'https';
import fs from 'fs';
import path from 'path';

const config = new Config();
const client = new FetchClient(config);

const url = 'https://code.coze.cn/api/sandbox/coze_coding/file/proxy?expire_time=-1&file_path=assets%2F%E4%BA%A7%E5%93%81%E7%B3%BB%E5%88%97.pptx&nonce=a73ca4fb-96bc-446b-9acb-c8e6b20de475&project_id=7637761902701101108&sign=c94a134b950472453c1e8fb928c42ff1e9de05dba88947f3a0edb49c147e628d';

const response = await client.fetch(url);

// Key images to download: section headers and product photos
const imageMap: Record<number, string> = {
  1: 'product-wise-system.jpg',      // HSE WISE system overview
  27: 'product-sensor-xsp21l.jpg',    // Integrated sensor 1
  29: 'product-sensor-xsx8l.jpg',     // Mushroom sensor
  31: 'product-sensor-xsm4l.jpg',     // Square microwave sensor
  75: 'product-highbay-1.jpg',        // High bay sensor 1
  77: 'product-highbay-2.jpg',        // High bay sensor 2
  79: 'product-highbay-3.jpg',        // High bay sensor 3
};

async function downloadImage(imageUrl: string, filename: string): Promise<void> {
  const dest = path.join('/workspace/projects/public', filename);
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(imageUrl, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded: ${filename}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      console.error(`Error downloading ${filename}:`, err.message);
      reject(err);
    });
  });
}

for (const [index, filename] of Object.entries(imageMap)) {
  const item = response.content[parseInt(index)];
  if (item?.type === 'image' && item.image?.display_url) {
    try {
      await downloadImage(item.image.display_url, filename);
    } catch (e) {
      console.error(`Failed to download ${filename}`);
    }
  }
}

console.log('\nDone!');

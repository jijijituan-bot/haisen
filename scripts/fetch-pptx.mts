import { FetchClient, Config } from 'coze-coding-dev-sdk';

const config = new Config();
const client = new FetchClient(config);

const url = 'https://code.coze.cn/api/sandbox/coze_coding/file/proxy?expire_time=-1&file_path=assets%2F%E4%BA%A7%E5%93%81%E7%B3%BB%E5%88%97.pptx&nonce=a73ca4fb-96bc-446b-9acb-c8e6b20de475&project_id=7637761902701101108&sign=c94a134b950472453c1e8fb928c42ff1e9de05dba88947f3a0edb49c147e628d';

const response = await client.fetch(url);

console.log('Title:', response.title);
console.log('Status:', response.status_code, response.status_message);
console.log('Content items:', response.content.length);

for (const item of response.content) {
  if (item.type === 'text') {
    console.log('\n--- TEXT ---');
    console.log(item.text);
  } else if (item.type === 'image') {
    console.log('\n--- IMAGE ---');
    console.log('display_url:', item.image?.display_url);
    console.log('size:', item.image?.width, 'x', item.image?.height);
  } else if (item.type === 'link') {
    console.log('\n--- LINK ---');
    console.log(item.url);
  }
}

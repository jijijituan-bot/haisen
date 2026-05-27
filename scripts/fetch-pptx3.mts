import { FetchClient, Config } from 'coze-coding-dev-sdk';

const config = new Config();
const client = new FetchClient(config);

const url = 'https://code.coze.cn/api/sandbox/coze_coding/file/proxy?expire_time=-1&file_path=assets%2F%E4%BA%A7%E5%93%81%E7%B3%BB%E5%88%97.pptx&nonce=a73ca4fb-96bc-446b-9acb-c8e6b20de475&project_id=7637761902701101108&sign=c94a134b950472453c1e8fb928c42ff1e9de05dba88947f3a0edb49c147e628d';

const response = await client.fetch(url);

// Output from item 60 onwards
for (let i = 60; i < response.content.length; i++) {
  const item = response.content[i];
  if (item.type === 'text' && item.text && item.text.trim()) {
    console.log(`[${i}]`, item.text.trim());
    console.log('---');
  } else if (item.type === 'image') {
    console.log(`[${i}] IMAGE: ${item.image?.display_url}`);
  }
}

const { Client } = require('discord.js-selfbot-v13');
const config = require('./config.json');

async function bumpWithAccount(account) {
  const client = new Client({ checkUpdate: false });

  return new Promise((resolve) => {

    client.on('ready', async () => {
      console.log(`Logged in as ${client.user.username}`);

      try {
        const channel = await client.channels.fetch(account.channelId);
        await channel.sendSlash('302050872383242240', 'bump');
        console.log(`Bump sent successfully`);
      } catch (err) {
        console.error(`Bump failed:`, err.message);
      } finally {
        client.destroy();
        resolve();
      }
    });

    client.login(account.token).catch(err => {
      console.error(`Login failed:`, err.message);
      resolve();
    });

  });
}

async function startBumpLoop() {
  while (true) {
    for (const account of config.accounts) {
      console.log(`Processing token...`);
      await bumpWithAccount(account);
      await new Promise(r => setTimeout(r, 5000));
    }

    console.log(`Waiting 2h 15m...`);
    await new Promise(r => setTimeout(r, 8100000));
  }
}

startBumpLoop();

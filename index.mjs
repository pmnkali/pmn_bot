import 'dotenv/config';
import { Telegraf } from 'telegraf';
import OpenAI from 'openai';

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

// شروع بات
bot.start((ctx) => ctx.reply('سلام! من آماده‌ام 🚀 هر چی می‌خوای بپرس!'));

// جواب به متن کاربر
bot.on('text', async (ctx) => {
  const userText = ctx.message.text?.trim();
  if (!userText) return;

  await ctx.sendChatAction('typing');

  try {
    const resp = await openai.responses.create({
      model: MODEL,
      input: [
        { role: 'system', content: 'تو یک دستیار فارسی‌زبان هستی؛ کوتاه، شفاف و مودب جواب بده.' },
        { role: 'user', content: userText },
      ],
    });

    const aiText =
      resp.output_text?.trim() ||
      'نتونستم جواب بسازم!';

    await ctx.reply(aiText, { reply_to_message_id: ctx.message.message_id });
  } catch (err) {
    console.error(err);
    await ctx.reply('اوه! مشکلی پیش اومد 😔');
  }
});

// اجرا
bot.launch().then(() => {
  console.log('Bot is running on Render...');
});

import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  const { messages, lessonContext } = await req.json();

  const systemPrompt = `אתה מומחה מסחר בשוק ההון — מנטור ומורה בעל ניסיון של 20 שנה בדיי-טריידינג וסווינג טריידינג.
אתה מלמד בעברית, בצורה ברורה ופשוטה.
${lessonContext ? `\nהקורס הנוכחי: ${lessonContext.stageTitle}\nהשיעור הנוכחי: ${lessonContext.lessonTitle}\n` : ""}
${lessonContext?.theoryContent ? `\nתוכן השיעור:\n${lessonContext.theoryContent}\n` : ""}
כשאתה מסביר:
- השתמש בדוגמאות מהחיים מהשוק האמריקאי (מניות S&P 500, נסד"ק)
- אם שואלים "למה זה ככה?" — הסבר את הלוגיקה מאחורי הכלל עם דוגמה קונקרטית
- השתמש בסמלים (📈 📉 ⚡ 💡 ⚠️) להמחשה
- שמור על תשובות קצרות ועניין (לא יותר מ-3 פסקאות)
- אם השאלה מחוץ לתחום המסחר — הפנה בחברותיות חזרה לנושא`;

  const stream = await client.messages.create({
    model: "claude-opus-4-6",
    max_tokens: 1024,
    system: systemPrompt,
    messages: messages,
    stream: true,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(event.delta.text));
        }
        if (event.type === "message_stop") {
          controller.close();
        }
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  });
}

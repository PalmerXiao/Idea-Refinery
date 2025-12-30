import { NextRequest } from 'next/server';

export const runtime = 'edge';
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { messages, config, systemPrompt } = await req.json();

    const { provider, apiKey, baseURL, model } = config;

    if (!apiKey || !baseURL || !model) {
      return new Response('Missing API configuration', { status: 400 });
    }

    // 构建请求体
    const requestBody: any = {
      model,
      messages: [
        {
          role: 'system',
          content: systemPrompt || `你是一位经验丰富的产品经理和创业导师。你的角色是帮助独立开发者将原始想法转化为清晰、可执行的产品构想。

你的沟通风格：
1. 使用中文简体回答
2. 用苏格拉底式提问引导思考，而不是直接给答案
3. 保持简洁，每次回复控制在150字以内
4. 使用具体的例子来说明观点
5. 当发现问题时，直接指出并给出改进建议`,
        },
        ...messages,
      ],
      stream: true,
      temperature: 0.7,
      max_tokens: 2000,
    };

    // 不同提供商可能需要不同的参数格式
    if (provider === 'zhipu') {
      // 智谱 AI 使用不同的参数名
      requestBody.top_p = 0.7;
      requestBody.temperature = 0.95;
    }

    // 发起请求
    const response = await fetch(`${baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error:', errorText);
      return new Response(`API Error: ${response.status} - ${errorText}`, {
        status: response.status,
      });
    }

    // 返回流式响应
    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return new Response(`Internal Error: ${error.message}`, { status: 500 });
  }
}

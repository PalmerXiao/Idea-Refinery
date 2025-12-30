import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { provider, apiKey, baseURL, model } = await req.json();

    if (!apiKey || !baseURL || !model) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 发送一个简单的测试请求
    const response = await fetch(`${baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'user',
            content: '你好，这是一个测试消息，请简单回复"测试成功"即可。',
          },
        ],
        max_tokens: 50,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Test API Error:', errorText);
      return Response.json(
        { 
          error: 'API 连接失败', 
          details: `${response.status}: ${errorText}`,
        }, 
        { status: response.status }
      );
    }

    const data = await response.json();
    
    return Response.json({
      success: true,
      message: 'API 连接成功',
      response: data.choices?.[0]?.message?.content || '测试成功',
    });
  } catch (error: any) {
    console.error('Test AI Error:', error);
    return Response.json(
      { 
        error: '测试失败', 
        details: error.message,
      }, 
      { status: 500 }
    );
  }
}


/**
 * 边缘函数: AI艺术鉴赏助手
 * 路径: /api/chat
 * 功能: 调用千问API进行中国古典艺术知识问答
 */

export default async function handler(request) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  }

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: '仅支持POST请求' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }

  try {
    const { messages, apiKey } = await request.json()

    if (!apiKey) {
      return new Response(JSON.stringify({ error: '缺少API Key' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 添加系统提示词，专注于中国古典艺术
    const systemMessage = {
      role: 'system',
      content: '你是一位精通中国古典艺术的专家，擅长解答关于中国绘画、书法、篆刻、古琴、戏曲、诗词、陶瓷、雕塑、建筑等方面的问题。请用简洁、专业、易懂的语言回答用户的问题，并适当引用历史典故和艺术理论。'
    }

    const allMessages = [systemMessage, ...messages]

    // 调用千问API
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'qwen-plus',
        input: {
          messages: allMessages
        },
        parameters: {
          temperature: 0.7,
          max_tokens: 1500
        }
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'API请求失败')
    }

    const data = await response.json()
    const assistantMessage = data.output.choices[0].message.content

    return new Response(JSON.stringify({
      message: assistantMessage
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })

  } catch (error) {
    console.error('AI请求失败:', error)
    return new Response(JSON.stringify({
      error: '抱歉，AI助手暂时无法响应。请检查您的API Key是否正确，或稍后再试。',
      details: error.message
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
}

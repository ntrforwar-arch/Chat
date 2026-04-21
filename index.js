import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

async function checkApiKey() {
    // Load the key from .env for better security practice
    const apiKey = process.env.MY_SECRET_API_KEY;

    console.log('Testing connectivity with OpenRouter...');

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey.trim()}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'http://localhost',
                'X-OpenRouter-Title': "uday's AI Terminal Check"
            },
            body: JSON.stringify({
                model: 'google/gemini-2.0-flash-001',
                messages: [{ role: 'user', content: 'Say hello' }]
            })
        });

        const data = await response.json();
        if (response.ok) {
            console.log('✅ Success! API Response:', data.choices[0].message.content);
        } else {
            console.error('❌ API Error:', data.error?.message || response.statusText);
        }
    } catch (error) {
        console.error('❌ Connection Error:', error.message);
    }
}

checkApiKey();
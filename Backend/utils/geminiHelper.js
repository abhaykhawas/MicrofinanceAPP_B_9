const axios = require('axios');
const { GEMINI_BASE, GEMINI_MODEL, API_KEY } = require('../config/ai');

const askGemini = async (prompt) => {
    console.log(API_KEY)
    const url = `${GEMINI_BASE}/models/${GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`;
    const body = {
        contents: [
            {parts : [{ text: prompt }]}
        ]
    }



    const res = await axios.post(url, body, {
        headers: {'Content-Type': 'application/json'}
    })
  


    return res.data
}

module.exports = askGemini
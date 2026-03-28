const axios = require('axios');
const { GEMINI_BASE, GEMINI_MODEL, API_KEY } = require('../config/ai');

const askGemini = async (prompt) => {
    console.log(API_KEY)
    const url = `${GEMINI_BASE}/models/${GEMINI_MODEL}:generateContent?key=AIzaSyBHHfdAgfcFmSlz78LghVNQ4jU8B-do-_c`;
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
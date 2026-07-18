const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: "AQ.Ab8RN6KZK314uxhj_hIpR3Im75nG4QQeph-xpUlWEk6oDLEvhg"
});

app.post("/ask", async (req, res) => {

    console.log("Request received!");

    try {

        const question = req.body.question;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: question
        });

        res.json({
            answer: response.text
        });

    } catch (error) {

        console.error(error);

        res.json({
            answer: "Error occurred."
        });

    }

});

app.listen(5500, () => {
    console.log("Server running on port 3000");
});
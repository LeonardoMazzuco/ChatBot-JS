import express from "express";
import OpenAI from "openai";
import cors from 'cors';

const app = express()

const endpoint = "https://projetoiasenai.openai.azure.com/openai/v1"; // process.env.OPENAI_URL  Possível mudança
const deploymentName = "gpt-5.4-mini";
const apiKey = process.env.OPENAI_API_KEY

const openai = new OpenAI({
    baseURL: endpoint,
    apiKey: apiKey
});


app.use(express.json()) // Conseguir utilizar Json no nosso código com o Express
app.use(cors())

app.get('/', (req, res) => {

    res.send('Seja bem vindo ao servidor!')

})

app.post('/chatbot', async (req, res) => {
    let mensagemUsuario = req.body.mensagem

    const resposta = await openai.responses.create({
        model: deploymentName,
        instructions: "Não utilize Markdown.  Você é um chatbop especializado em imóveis, portanto deve evitar responder sobre outros temas. Caso peguntado sobre outro assunto pode tentar sugerir algo sobre o tema, que tenha relação com imóveis, se for possível. Seja sempre educado.   ",
        input: mensagemUsuario
    })

    res.json({
        respostaChat: resposta.output_text
    })



})

app.listen(3000, () => {
    console.log('Servidor está rodando na porta 3000')
})
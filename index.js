//setup
import path from "node:path";
import "dotenv/config";

import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


//google sheets auth && config
const spreadsheetId = `${process.env.SHEETS_ID}`;
import { google } from "googleapis";
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const CREDENTIALS_PATH = path.join(__dirname, 'credentials.json');
//set up google authetication obj
const auth = new google.auth.GoogleAuth({
    keyFile: './credentials.json',
    scopes: SCOPES,
});


//const Bot = require('node-telegram-bot-api');
//const bot = new Bot(process.env.TELEGRAM_KEY, {polling:true});

import { Bot, InlineKeyboardBuilder, ReplyKeyboardBuilder} from "node-telegram-bot-api";
import { run } from "node-telegram-bot-api/node";
const bot = new Bot(`${process.env.TELEGRAM_KEY}`);

let step = null;
let tipo = null;
let nome = null;


const primeiroMenu ={
    text: "O que você deseja fazer?",
    reply_markup: new InlineKeyboardBuilder()
    .text("Adicionar Renda", "renda")
    .text("Adicionar Gasto", "gasto")
    .row()
    .text("Reserva", "reserva")
    .text("Dívida", "divida")
    .row()
    .text("Sair", "sair")
    .build()

}

const segundoMenu = {
    reply_markup: new InlineKeyboardBuilder() 
        .text ("Novo Tipo", "novo")
        .text ("Tipo Existente", "existente")
        .row()
        .text ("Ver Todos Tipos", "verTipos")
        .text ("Voltar P/ início", "voltar_menu1")
        .row()
        .build()
};

const novoMenu = {
    reply_markup: new InlineKeyboardBuilder()
    .text ("Nome")
    .build()
};

const existenteMenu = {

};

/*const volta_inicio = {
    reply_markup: new InlineKeyboardBuilder()
    .text ("Voltar para o início")
    .build(),
    await ctx.editMessageText({
    })
}*/
    

bot.hears(/\/?ola|oi|olá|eae/i, async (ctx) => {    
    await ctx.reply(primeiroMenu.text, {
        reply_markup: primeiroMenu.reply_markup,
    });
    }   
);

bot.on("callback_query", async (ctx) => {
    const data = ctx.callbackQuery?.data;
    if (!data) return;

    await ctx .answerCallbackQuery();

    switch (data){
        case ("renda"):
        case ("gasto"):
        case ("reserva"):
        case ("divida"):{
            step = null;
            tipo = data;
            await ctx.editMessageText({            
            text: `Você já adicionou ${tipo} desse tipo?`,
            reply_markup: segundoMenu.reply_markup}
            );
            return;
        }
        /*case ("novo"):{
            step = "novo_nome";
            await bot.editMessageText({
                text: "Qual é o novo nome?",
                reply_markup: 
            })

        }*/
    }

    }

);

await run(bot, { exitOnError: true });
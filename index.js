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

import { Bot, InlineKeyboardBuilder, ReplyKeyboardBuilder , editMessageText} from "node-telegram-bot-api";
import { run } from "node-telegram-bot-api/node";
const bot = new Bot(`${process.env.TELEGRAM_KEY}`);

let setp = null;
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
};

const existenteMenu = {

};
    

bot.hears(/\/?ola|oi|olá|eae/i, async (ctx) => {    
    await ctx.reply(primeiroMenu.text, {
        reply_markup: primeiroMenu.reply_markup,text ("Ver Todos Tipos", "verTipos")
    });
    }   
);

bot.on("callback_query", async (ctx) => {
    const data = ctx.callbackQuery?.data;
    if (!data) return;

    await ctx .answerCallbackQuery();

    switch (data){
        case ("renda" || "gasto" || "reserva" || "divida"):{
            await bot.editMessageText({ 
                text: 'Você ja adicionou um(a) ${data} com o mesmo tipo?',
                reply_markup: segundoMenu.reply_markup, v                                                                        
            })
        }
        case ("novo"):{

        }
    }

    }

);

await run(bot, { exitOnError: true });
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

import { Bot, InlineKeyboardBuilder, ReplyKeyboardBuilder } from "node-telegram-bot-api";
import { run } from "node-telegram-bot-api/node";
const bot = new Bot(`${process.env.TELEGRAM_KEY}`);


const primeiroMenu = {
    text: "O que você deseja fazer?",
    options: {
        reply_markup: {
            inline_keyboard: [
                [
                    {text: "Adicionar Renda", callback_data: "renda"},
                    {text: "Adicionar Gasto", callback_data: "gasto"}
                ],
                [
                    {text: "Reserva", callback_data: "reserva"},
                    {text: "Dívida", callback_data: "divida"}
                ]
            ]
        }
    }
}

const segundoMenu = {
    options: {
        reply_markup: {
            inline_keyboard: [
                [
                    {text: "Novo Tipo", callback_data: "novo"},
                    {text: "Tipo Existente", calback_data: "existente"}
                ],
                [
                    {text: "Ver Todos Tipos", callback_data: "verTipos"},
                    {text: "Voltar", callback_data: "voltar"}
                ]
            ]
        }
    }
}

bot.hears(/\/?ola|oi|olá|eae/i, async (ctx) => {
    await ctx.reply(primeiroMenu.text, primeiroMenu.options);
});

await run(bot, { exitOnError: true });
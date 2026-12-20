import path from "node:path";
import "dotenv/config";

import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const spreadsheetId = `${process.env.SHEETS_ID}`;
import { google } from "googleapis";
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const CREDENTIALS_PATH = path.join(__dirname, 'credentials.json');
//set up google authetication obj
const auth = new google.auth.GoogleAuth({
    keyFile: './credentials.json',
    scopes: SCOPES,
});


//onst Bot = require('node-telegram-bot-api');
//const bot = new Bot(process.env.TELEGRAM_KEY, {polling:true});

import { Bot, InlineKeyboardBuilder, ReplyKeyboardBuilder } from "node-telegram-bot-api";
import { run } from "node-telegram-bot-api/node";
const bot = new Bot(`${process.env.TELEGRAM_KEY}`);

async function update_spreadsheet(spreadsheetId, range, valueInputOption, _values){
    const client = await auth.getClient();
    const sheets = google.sheets({version: 'v4', auth: client});

    let values = [['1', '2', '3', '1']];
    const resource = {
        values
    };
    try{
        const result = await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'sheet1',
        valueInputOption: 'RAW',
        resource,       
        });
        console.log(`${result.data.updates.updatedCells} células adicionadas.`);
        return result;
    }catch(error){
        if(error.response && error.response.data && error.response.data.error){
            console.error('Erro na API do Google:', error.response.data.error.message);
        } else {
            console.error('Erro no sistema:', error.message);
        }
    }
}


//Pre-assign menu text
const firstMenu = "O que você deseja fazer?";
const secondMenu = "<b>Menu 2</b>\n\nA better menu with even more shiny inline buttons.";

//Pre-assign button text
const rendaBotao = "Adicionar Renda";
const gastoBotao = "Adicionar Gasto";
const reservaBotao = "Reserva";
const dividaBotao = "Dívidas";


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
                    {text: "Dívidas", callback_data: "divida"}
                ]
            ]
        }
    }
}

bot.hears(/\/?ola|oi|olá/i, (msg, match) => {
    const chatId = msg.chat.id;
    bot.reply(chatId, primeiroMenu);
});

update_spreadsheet(spreadsheetId);

await run(bot, { exitOnError: true });
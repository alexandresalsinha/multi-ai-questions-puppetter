const bodyParser = require('body-parser');
var cookieParser = require('cookie-parser');

const express = require("express");
const app = express();
var server = require('http').Server(app);
var io = require('socket.io')(server);

const puppeteer = require('puppeteer-extra')
var request = require('request');
const requestPromise = require("request-promise");
const querystring = require('querystring');
const fs = require('fs');
var schedule = require('node-schedule');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');

const VERSION = "1.9 - UPD: intermarche GetProductMetadata show chrome";

var fetch = require('node-fetch');
// require('log-timestamp');

var SocketUsers = new Map();

require('dotenv').config()

app.set('view engine', 'ejs'); 2
app.use(express.static('public'));
app.set('port', (process.env.PORT || 3005));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//OBSOLETE
// app.use(bodyParser.json()); // support json encoded bodies
// app.use(bodyParser.urlencoded({ extended: true })); // support encoded bodies

app.use(cookieParser());

var isToAddItemsToBasket = false;

function isEmpty(obj) {
    for (var key in obj) {
        if (obj.hasOwnProperty(key))
            return false;
    }
    return true;
}

function removeTags(str) {
    if ((str === null) || (str === ''))
        return false;
    else
        str = str.toString();
    return str.replace(/(<([^>]+)>)/ig, '');
}

const args = [
    "--disable-dev-shm-usage",
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-accelerated-2d-canvas",
    "--disable-gpu",
    "--lang=en-US,en"
];
var browser2;

var pageGlobal;

const prompt = process.argv[2] || "Diz-me qual é o banco português que tem menos manutenção de conta e taxas";
// server.listen(app.get('port'), () => {
//     console.log('Node app is running on port ' + app.get('port'));
//     console.log('Version:' + VERSION);
// });
puppeteer.use(StealthPlugin());

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function openAiPages() {
    (async () => {
        var startDate = new Date();
        // puppeteer.use(StealthPlugin());


        const browser = await puppeteer.launch({
            userDataDir: './user_data',
            headless: false,
            args: ['--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-gpu',
                '--enable-features=NetworkService'],
            ignoreHTTPSErrors: true,
            // Increase the internal connection timeout (value in milliseconds)
            // 0 or a very high number like 600000 (10 minutes)
            protocolTimeout: 0,

        });

        const page = await browser.newPage()
        await page.setViewport({ width: 1280, height: 720 });

        await page.setExtraHTTPHeaders({
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36',
            'upgrade-insecure-requests': '1',
            'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'accept-encoding': 'gzip, deflate, br',
            'accept-language': 'en-US,en;q=0.9,en;q=0.8'
        });

                await page.goto('https://chatgpt.com/', {
                    timeout: 250000,
                    waitUntil: 'networkidle2',
                    // waitUntil: 'domcontentloaded'
                });

        var anchorLogin = await page.$('#prompt-textarea > p')
                await page.evaluate(e => e.click(), anchorLogin);

                // await page.click("#prompt-textarea");
                await page.type('#prompt-textarea > p', prompt)
        await page.keyboard.press('Enter');

        
        
        
        
        // const pageClaude = await browser.newPage();

        // await pageClaude.setViewport({ width: 1280, height: 720 });

        // await pageClaude.setExtraHTTPHeaders({
        //     'user-agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36',
        //     'upgrade-insecure-requests': '1',
        //     'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        //     'accept-encoding': 'gzip, deflate, br',
        //     'accept-language': 'en-US,en;q=0.9,en;q=0.8'
        // });
        // await pageClaude.setDefaultNavigationTimeout(0);
        // await pageClaude.setDefaultTimeout(0);
        // // await pageClaude.goto('https://claude.ai/login', {
        // await pageClaude.goto('https://claude.ai/new', {
        //     timeout: 25000000,
        //     waitUntil: 'networkidle2',
        //     // waitUntil: 'domcontentloaded'
        // });
        // await delay(5000);

        // const selector = String.raw`.tiptap.ProseMirror`;
        // var anchorLogin2 = await pageClaude.$(selector);
        // // await pageClaude.evaluate(e => e.click(), anchorLogin2);

        // await pageClaude.type(selector, prompt)
        // var buttons = await pageClaude.$$('button');
        // //await pageClaude.evaluate(e => e.click(), buttons[17]);


        // for (let index = 0; index < buttons.length; index++) {
        //     const element = buttons[index];
        //     // await pageClaude.evaluate(e => e.name,element);
        //     const inlineCss = await element.evaluate(el => el.className);
        //     // const cssText = await element.evaluate(el => el.style.cssText);

        //     const classNames = await element.evaluate((el) => {
        //         // Array.from is necessary because classList is a DOMTokenList, not a standard Array
        //         return Array.from(el.classList);
        //     });

        //     if (classNames.includes("Button_claude__c_hZy")) {
        //         await pageClaude.evaluate(e => e.click(), element);
        //         console.log("Clicked button with Button_claude__c_hZy class:", classNames);
        //     }
        //     // console.log(classNames);
        // }
        // // await pageClaude.waitForSelector('#jhgvjhgfjhgf', { timeout: 0 });

const pageGemini = await browser.newPage();

         await pageGemini.setViewport({ width: 1280, height: 720 });

        await pageGemini.setExtraHTTPHeaders({
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36',
            'upgrade-insecure-requests': '1',
            'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'accept-encoding': 'gzip, deflate, br',
            'accept-language': 'en-US,en;q=0.9,en;q=0.8'
        });
        await pageGemini.setDefaultNavigationTimeout(0);
         await pageGemini.setDefaultTimeout(0);
        // await pageGemini.goto('https://claude.ai/login', {
        await pageGemini.goto('https://gemini.google.com/app', {
            timeout: 25000000,
            waitUntil: 'networkidle2',
            // waitUntil: 'domcontentloaded'
        });
        const selectorGemini = String.raw`rich-textarea`;
        var anchorLogin2 = await pageGemini.$(selectorGemini);
        await pageGemini.evaluate(e => e.click(), anchorLogin2);
        
        await pageGemini.type( selectorGemini, prompt)
        await pageGemini.keyboard.press('Enter');

        //  var buttons = await pageGemini.$('button');
        // await pageGemini.waitForSelector('#jhgvjhgfjhgf', { timeout: 0 });


        const pageperplexity = await browser.newPage();
        await pageperplexity.setViewport({ width: 1280, height: 720 });
        await pageperplexity.setExtraHTTPHeaders({
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36',
            'upgrade-insecure-requests': '1',
            'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'accept-encoding': 'gzip, deflate, br',
            'accept-language': 'en-US,en;q=0.9,en;q=0.8'
        });
        await pageperplexity.setDefaultNavigationTimeout(0);
        await pageperplexity.setDefaultTimeout(0);
        await pageperplexity.goto('https://www.perplexity.ai/', {
            timeout: 25000000,
            waitUntil: 'networkidle2',
            // waitUntil: 'domcontentloaded'
        });
        const selectorPerplexity = String.raw`#ask-input`;
        var anchorLogin3 = await pageperplexity.$(selectorPerplexity);
        await pageperplexity.evaluate(e => e.click(), anchorLogin3);

        await pageperplexity.type(selectorPerplexity, prompt)
        await pageperplexity.keyboard.press('Enter');

        //  var buttons = await pageGemini.$('button');
        // await pageperplexity.waitForSelector('#jhgvjhgfjhgf', { timeout: 0 });

        // Keep the browser open indefinitely by awaiting a promise that never resolves.
        await new Promise(() => { });
        //    await navigationPromise;
        return;
    })()
}
openAiPages()
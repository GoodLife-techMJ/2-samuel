# 撒母耳記下：你是我的燈

走進撒母耳記下的像素體驗遊戲（HD-2D 風格）。你是一位旅人，從大衛聽見掃羅死訊的那一天開始，走過他作王的四十年，直到亞勞拿的禾場。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/2-samuel/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

全卷 24 章、695 節都走得到。

- 第一章「弓歌」
- 第二章「猶大家的王」
- 第三章「押尼珥」
- 第四章「伊施波設」
- 第五章「大衛城」
- 第六章「約櫃進城」
- 第七章「永遠的家」
- 第八章「秉公行義」
- 第九章「米非波設」
- 第十章「哈嫩」
- 第十一章「烏利亞」
- 第十二章「你就是那人」
- 第十三章「他瑪」
- 第十四章「提哥亞的婦人」
- 第十五章「汲淪溪」
- 第十六章「由他咒罵」
- 第十七章「兩個計謀」
- 第十八章「我兒押沙龍」
- 第十九章「王回來了」
- 第二十章「亞比拉的婦人」
- 第二十一章「利斯巴」
- 第二十二章「大衛的歌」
- 第二十三章「伯利恆的水」
- 第二十四章「亞勞拿的禾場」

## 帶學生讀之前

第十一章拔示巴和烏利亞、第十三章他瑪受害、第十七章亞希多弗、第十八章押沙龍的死、第二十一章掃羅的七個子孫，內容都很沉重。經文照原樣呈現，畫面不畫這些場面，這五章開始前也會先提醒，第十三、十七章附了可以求助的電話。請老師先看過，再決定怎麼帶。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`deeds.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/citadel.js`：香柏木的王宮、廊子、平頂、城門樓、約旦河、以法蓮的樹林
- `js/shiloh.js`、`philistia.js`、`kingdom.js`、`elah.js`、`wild.js`：約櫃、牛車、人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。

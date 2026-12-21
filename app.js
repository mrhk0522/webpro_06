"use strict";

const express = require('express');
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static("public"));


let riders = [
    {
        id: 1,
        name: "仮面ライダークウガ",
        series: "仮面ライダークウガ",
        user: "五代雄介",
        motif: "クワガタムシ",
        description: "古代の戦士クウガの力を受け継ぎ，人々の笑顔を守るために戦うライダー"
    },
    {
        id: 2,
        name: "仮面ライダーアギト",
        series: "仮面ライダーアギト",
        user: "津上翔一",
        motif: "龍",
        description: "人間の進化に関わるアギトの力を持ち，アンノウンと戦うライダー"
    },
    {
        id: 3,
        name: "仮面ライダー龍騎",
        series: "仮面ライダー龍騎",
        user: "城戸真司",
        motif: "ドラゴン",
        description: "ドラグレッダーと契約し，ライダー同士の戦いを止めるために戦うライダー"
    },
    {
        id: 4,
        name: "仮面ライダーファイズ",
        series: "仮面ライダー555",
        user: "乾巧",
        motif: "ギリシャ文字のΦ，携帯電話",
        description: "ファイズギアを使用して変身し，オルフェノクと戦うライダー"
    },
    {
        id: 5,
        name: "仮面ライダーブレイド",
        series: "仮面ライダー剣",
        user: "剣崎一真",
        motif: "ヘラクレスオオカブト，スペード",
        description: "ラウズカードの力を使用し，アンデッドを封印するライダー"
    },
    {
        id: 6,
        name: "仮面ライダー響鬼",
        series: "仮面ライダー響鬼",
        user: "ヒビキ",
        motif: "鬼，和太鼓",
        description: "鍛錬によって鬼に変身し，音の力で魔化魍を退治するライダー"
    },
    {
        id: 7,
        name: "仮面ライダーカブト",
        series: "仮面ライダーカブト",
        user: "天道総司",
        motif: "カブトムシ",
        description: "クロックアップによる高速移動能力を持ち，ワームと戦うライダー"
    },
    {
        id: 8,
        name: "仮面ライダー電王",
        series: "仮面ライダー電王",
        user: "野上良太郎",
        motif: "電車，昔話",
        description: "イマジンたちと協力し，時の列車デンライナーに乗って時間を守るライダー"
    },
    {
        id: 9,
        name: "仮面ライダーキバ",
        series: "仮面ライダーキバ",
        user: "紅渡",
        motif: "コウモリ，吸血鬼",
        description: "キバットバットIII世の力で変身し，ファンガイアと戦うライダー"
    },
    {
        id: 10,
        name: "仮面ライダーディケイド",
        series: "仮面ライダーディケイド",
        user: "門矢士",
        motif: "バーコード，カード",
        description: "さまざまな世界を旅し，歴代仮面ライダーの力を使用できるライダー"
    },
    {
        id: 11,
        name: "仮面ライダーW",
        series: "仮面ライダーW",
        user: "左翔太郎，フィリップ",
        motif: "アルファベットのW，メモリ",
        description: "二人で一人の仮面ライダーに変身し，風都の平和を守るライダー"
    },
    {
        id: 12,
        name: "仮面ライダーオーズ",
        series: "仮面ライダーオーズ/OOO",
        user: "火野映司",
        motif: "動物，メダル",
        description: "3枚のコアメダルを組み合わせ，さまざまな動物の能力を使用するライダー"
    },
    {
        id: 13,
        name: "仮面ライダーフォーゼ",
        series: "仮面ライダーフォーゼ",
        user: "如月弦太朗",
        motif: "宇宙飛行士，ロケット",
        description: "アストロスイッチを使用し，仲間との友情を大切にしながら戦うライダー"
    },
    {
        id: 14,
        name: "仮面ライダーウィザード",
        series: "仮面ライダーウィザード",
        user: "操真晴人",
        motif: "魔法使い，宝石",
        description: "ウィザードリングを使用して魔法を操り，人々の希望を守るライダー"
    },
    {
        id: 15,
        name: "仮面ライダー鎧武",
        series: "仮面ライダー鎧武",
        user: "葛葉紘汰",
        motif: "戦国武将，オレンジ",
        description: "ロックシードを使用し，フルーツをモチーフとした鎧を装着して戦うライダー"
    },
    {
        id: 16,
        name: "仮面ライダードライブ",
        series: "仮面ライダードライブ",
        user: "泊進ノ介",
        motif: "自動車，タイヤ",
        description: "ベルトさんと協力し，シフトカーの力を使用してロイミュードと戦うライダー"
    },
    {
        id: 17,
        name: "仮面ライダーゴースト",
        series: "仮面ライダーゴースト",
        user: "天空寺タケル",
        motif: "幽霊，眼球",
        description: "ゴースト眼魂を使用し，歴史上の偉人の力を借りて戦うライダー"
    },
    {
        id: 18,
        name: "仮面ライダーエグゼイド",
        series: "仮面ライダーエグゼイド",
        user: "宝生永夢",
        motif: "ゲーム，医師",
        description: "ライダーガシャットを使用し，ゲーム病から患者の命を救うライダー"
    },
    {
        id: 19,
        name: "仮面ライダービルド",
        series: "仮面ライダービルド",
        user: "桐生戦兎",
        motif: "科学，ウサギ，戦車",
        description: "2本のフルボトルを組み合わせ，科学の力を利用して戦うライダー"
    },
    {
        id: 20,
        name: "仮面ライダージオウ",
        series: "仮面ライダージオウ",
        user: "常磐ソウゴ",
        motif: "時計，文字",
        description: "ライドウォッチを使用し，歴代平成仮面ライダーの力を受け継ぐライダー"
    }
];

app.get("/riders", (req, res) => {
    res.render("riders", { data: riders });
});

app.get("/riders/create", (req, res) => {
    res.render("riders_create");
});

app.post("/riders", (req, res) => {
    let id = 1;

    for( let row of riders ) {
        if( row.id >= id ) {
            id = row.id + 1;
        }
    }

    let name = req.body.name;
    let series = req.body.series;
    let user = req.body.user;
    let motif = req.body.motif;
    let description = req.body.description;

    let newdata = {
        id: id,
        name: name,
        series: series,
        user: user,
        motif: motif,
        description: description
    };

    riders.push( newdata );
    res.redirect("/riders");
});

app.get("/riders/:number", (req, res) => {
    let number = req.params.number;
    let rider = riders[number];

    if (!Number.isInteger(Number(number)) || !rider ||
        !/^(0|[1-9]\d*)$/.test(number)) {
        return res.status(404).send("指定されたライダーが見つかりません");
    }

    res.render("riders_detail", {
        data: rider,
        number: number
    });
});

app.get("/riders/edit/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !riders[number]) {
        return res.status(404).send("指定されたライダーが見つかりません");
    }

    res.render("riders_edit", {
        data: riders[number],
        number: number
    });
});

app.post("/riders/update/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !riders[number]) {
        return res.status(404).send("指定されたライダーが見つかりません");
    }

    let name = req.body.name;
    let series = req.body.series;
    let user = req.body.user;
    let motif = req.body.motif;
    let description = req.body.description;

    riders[number].name = name;
    riders[number].series = series;
    riders[number].user = user;
    riders[number].motif = motif;
    riders[number].description = description;

    res.redirect("/riders");
});

app.get("/riders/delete/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !riders[number]) {
        return res.status(404).send("指定されたライダーが見つかりません");
    }

    riders.splice(number, 1);

    res.redirect("/riders");
});

app.listen(8080, () => {
    console.log("Server running on port 8080");
});
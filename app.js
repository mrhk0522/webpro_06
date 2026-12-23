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

let stands = [
    {
        id: 1,
        name: "スタープラチナ",
        user: "空条承太郎",
        part: 3,
        ability: "圧倒的なパワーと精密な動作を持ち，時間を止める",
        range: "近距離"
    },
    {
        id: 2,
        name: "ハイエロファントグリーン",
        user: "花京院典明",
        part: 3,
        ability: "体を紐状に伸ばし，エメラルドスプラッシュを放つ",
        range: "遠距離"
    },
    {
        id: 3,
        name: "シルバーチャリオッツ",
        user: "ジャン・ピエール・ポルナレフ",
        part: 3,
        ability: "剣を使用して高速で攻撃する",
        range: "近距離"
    },
    {
        id: 4,
        name: "ハーミットパープル",
        user: "ジョセフ・ジョースター",
        part: 3,
        ability: "茨状のスタンドを使用して念写を行う",
        range: "中距離"
    },
    {
        id: 5,
        name: "マジシャンズレッド",
        user: "モハメド・アヴドゥル",
        part: 3,
        ability: "炎を自在に操り攻撃する",
        range: "中距離"
    },
    {
        id: 6,
        name: "ザ・フール",
        user: "イギー",
        part: 3,
        ability: "砂を自在に操り，さまざまな形に変化させる",
        range: "中距離"
    },
    {
        id: 7,
        name: "クレイジー・ダイヤモンド",
        user: "東方仗助",
        part: 4,
        ability: "壊れた物を直したり，他人の傷を治したりする",
        range: "近距離"
    },
    {
        id: 8,
        name: "エコーズ ACT3",
        user: "広瀬康一",
        part: 4,
        ability: "対象を重くして動きを封じる",
        range: "近距離"
    },
    {
        id: 9,
        name: "ザ・ハンド",
        user: "虹村億泰",
        part: 4,
        ability: "右手で触れた物や空間を削り取る",
        range: "近距離"
    },
    {
        id: 10,
        name: "ヘブンズドアー",
        user: "岸辺露伴",
        part: 4,
        ability: "対象を本に変え，記憶を読んだり命令を書き込んだりする",
        range: "近距離"
    },
    {
        id: 11,
        name: "ゴールド・エクスペリエンス",
        user: "ジョルノ・ジョバァーナ",
        part: 5,
        ability: "物体に生命を与え，生物に変化させる",
        range: "近距離"
    },
    {
        id: 12,
        name: "スティッキィ・フィンガーズ",
        user: "ブローノ・ブチャラティ",
        part: 5,
        ability: "触れた物にジッパーを取り付ける",
        range: "近距離"
    },
    {
        id: 13,
        name: "セックス・ピストルズ",
        user: "グイード・ミスタ",
        part: 5,
        ability: "6体のスタンドが銃弾の軌道を変える",
        range: "遠距離"
    },
    {
        id: 14,
        name: "エアロスミス",
        user: "ナランチャ・ギルガ",
        part: 5,
        ability: "小型飛行機で攻撃し，二酸化炭素を探知する",
        range: "遠距離"
    },
    {
        id: 15,
        name: "ムーディー・ブルース",
        user: "レオーネ・アバッキオ",
        part: 5,
        ability: "過去に起きた出来事を再生する",
        range: "中距離"
    },
    {
        id: 16,
        name: "パープル・ヘイズ",
        user: "パンナコッタ・フーゴ",
        part: 5,
        ability: "拳のカプセルから殺人ウイルスを放出する",
        range: "近距離"
    },
    {
        id: 17,
        name: "ストーン・フリー",
        user: "空条徐倫",
        part: 6,
        ability: "自身の肉体を糸に変化させて操る",
        range: "中距離"
    },
    {
        id: 18,
        name: "キッス",
        user: "エルメェス・コステロ",
        part: 6,
        ability: "シールを貼った対象を2つに増やす",
        range: "近距離"
    },
    {
        id: 19,
        name: "ウェザー・リポート",
        user: "ウェザー・リポート",
        part: 6,
        ability: "天候や大気を自在に操る",
        range: "広範囲"
    },
    {
        id: 20,
        name: "ダイバー・ダウン",
        user: "ナルシソ・アナスイ",
        part: 6,
        ability: "物体の内部に潜り込み，内部構造を変更する",
        range: "近距離"
    }
];

let movies = [
    {
        id: 1,
        title: "インターステラー",
        genre: "SF",
        year: 2014,
        description: "人類の未来を救うため，新たな居住可能な惑星を探す宇宙飛行士たちの物語"
    },
    {
        id: 2,
        title: "インセプション",
        genre: "SF",
        year: 2010,
        description: "他人の夢に侵入し，特定の考えを植え付ける任務に挑む男の物語"
    },
    {
        id: 3,
        title: "TENET テネット",
        genre: "SF",
        year: 2020,
        description: "時間の逆行を利用し，世界の危機を阻止するために戦う主人公の物語"
    },
    {
        id: 4,
        title: "ダークナイト",
        genre: "アクション",
        year: 2008,
        description: "ゴッサム・シティを守るバットマンと犯罪者ジョーカーの戦いを描いた物語"
    },
    {
        id: 5,
        title: "ジョーカー",
        genre: "ドラマ",
        year: 2019,
        description: "コメディアンを夢見る孤独な男性がジョーカーへと変貌していく物語"
    },
    {
        id: 6,
        title: "アベンジャーズ／エンドゲーム",
        genre: "アクション",
        year: 2019,
        description: "失われた仲間や人々を取り戻すため，ヒーローたちが再び集結する物語"
    },
    {
        id: 7,
        title: "スパイダーマン：ノー・ウェイ・ホーム",
        genre: "アクション",
        year: 2021,
        description: "正体を知られたピーターが魔術の影響で別の世界の敵と対峙する物語"
    },
    {
        id: 8,
        title: "トップガン マーヴェリック",
        genre: "アクション",
        year: 2022,
        description: "伝説のパイロットが若い精鋭たちを指導し，困難な任務に挑む物語"
    },
    {
        id: 9,
        title: "タイタニック",
        genre: "恋愛",
        year: 1997,
        description: "豪華客船タイタニック号で出会った身分の異なる男女の恋愛を描いた物語"
    },
    {
        id: 10,
        title: "ラ・ラ・ランド",
        genre: "ミュージカル",
        year: 2016,
        description: "女優を目指す女性とジャズピアニストの男性が夢と恋に向き合う物語"
    },
    {
        id: 11,
        title: "ショーシャンクの空に",
        genre: "ドラマ",
        year: 1994,
        description: "刑務所に収監された銀行員が希望を持ち続け，自由を求める物語"
    },
    {
        id: 12,
        title: "グリーンブック",
        genre: "ドラマ",
        year: 2018,
        description: "黒人ピアニストと白人運転手が演奏旅行を通して友情を育む物語"
    },
    {
        id: 13,
        title: "バック・トゥ・ザ・フューチャー",
        genre: "SF",
        year: 1985,
        description: "高校生がタイムマシンで過去に移動し，自分の未来を守るために奮闘する物語"
    },
    {
        id: 14,
        title: "ハリー・ポッターと賢者の石",
        genre: "ファンタジー",
        year: 2001,
        description: "自分が魔法使いであることを知った少年が魔法学校で冒険を始める物語"
    },
    {
        id: 15,
        title: "ジュラシック・パーク",
        genre: "アドベンチャー",
        year: 1993,
        description: "現代に復活した恐竜たちが暴走し，人々が島からの脱出を目指す物語"
    },
    {
        id: 16,
        title: "君の名は。",
        genre: "アニメーション",
        year: 2016,
        description: "夢の中で身体が入れ替わる少年と少女が互いの存在を探し求める物語"
    },
    {
        id: 17,
        title: "天気の子",
        genre: "アニメーション",
        year: 2019,
        description: "東京に家出してきた少年と天気を晴れにする力を持つ少女の物語"
    },
    {
        id: 18,
        title: "すずめの戸締まり",
        genre: "アニメーション",
        year: 2022,
        description: "災いをもたらす扉を閉めるため，少女が日本各地を旅する物語"
    },
    {
        id: 19,
        title: "千と千尋の神隠し",
        genre: "アニメーション",
        year: 2001,
        description: "不思議な世界に迷い込んだ少女が両親を救うために働き成長する物語"
    },
    {
        id: 20,
        title: "ゴジラ-1.0",
        genre: "特撮",
        year: 2023,
        description: "戦後の日本に出現したゴジラに対し，人々が立ち向かう物語"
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

app.get("/stands", (req, res) => {
    res.render("stands", { data: stands });
});

app.get("/stands/create", (req, res) => {
    res.render("stands_create");
});

app.post("/stands", (req, res) => {
    let id = 1;

    for( let row of stands ) {
        if( row.id >= id ) {
            id = row.id + 1;
        }
    }

    let name = req.body.name;
    let user = req.body.user;
    let part = Number(req.body.part);
    let ability = req.body.ability;
    let range = req.body.range;

    if (!Number.isInteger(part) || part < 1) {
        return res.status(400).send("登場する部を正しく入力してください");
    }

    let newdata = {
        id: id,
        name: name,
        user: user,
        part: part,
        ability: ability,
        range: range
    };

    stands.push( newdata );
    res.redirect("/stands");
});

app.get("/stands/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !stands[number]) {
        return res.status(404).send("指定されたスタンドが見つかりません");
    }

    res.render("stands_detail", {
        data: stands[number],
        number: number
    });
});

app.get("/stands/edit/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !stands[number]) {
        return res.status(404).send("指定されたスタンドが見つかりません");
    }

    res.render("stands_edit", {
        data: stands[number],
        number: number
    });
});

app.post("/stands/update/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !stands[number]) {
        return res.status(404).send("指定されたスタンドが見つかりません");
    }

    let name = req.body.name;
    let user = req.body.user;
    let part = Number(req.body.part);
    let ability = req.body.ability;
    let range = req.body.range;

    if (!Number.isInteger(part) || part < 1) {
        return res.status(400).send("登場する部を正しく入力してください");
    }

    stands[number].name = name;
    stands[number].user = user;
    stands[number].part = part;
    stands[number].ability = ability;
    stands[number].range = range;

    res.redirect("/stands");
});

app.get("/stands/delete/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !stands[number]) {
        return res.status(404).send("指定されたスタンドが見つかりません");
    }

    stands.splice(number, 1);

    res.redirect("/stands");
});

app.get("/movies", (req, res) => {
    res.render("movies", { data: movies });
});

app.get("/movies/create", (req, res) => {
    res.render("movies_create");
});

app.post("/movies", (req, res) => {
    let id = 1;

    for( let row of movies ) {
        if( row.id >= id ) {
            id = row.id + 1;
        }
    }

    let title = req.body.title;
    let genre = req.body.genre;
    let year = Number(req.body.year);
    let description = req.body.description;

    if (!Number.isInteger(year) || year < 1) {
        return res.status(400).send("公開年を正しく入力してください");
    }

    let newdata = {
        id: id,
        title: title,
        genre: genre,
        year: year,
        description: description
    };

    movies.push( newdata );
    res.redirect("/movies");
});

app.get("/movies/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !movies[number]) {
        return res.status(404).send("指定された映画が見つかりません");
    }

    res.render("movies_detail", {
        data: movies[number],
        number: number
    });
});

app.get("/movies/edit/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !movies[number]) {
        return res.status(404).send("指定された映画が見つかりません");
    }

    res.render("movies_edit", {
        data: movies[number],
        number: number
    });
});

app.post("/movies/update/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !movies[number]) {
        return res.status(404).send("指定された映画が見つかりません");
    }

    let title = req.body.title;
    let genre = req.body.genre;
    let year = Number(req.body.year);
    let description = req.body.description;

    if (!Number.isInteger(year) || year < 1) {
        return res.status(400).send("公開年を正しく入力してください");
    }

    movies[number].title = title;
    movies[number].genre = genre;
    movies[number].year = year;
    movies[number].description = description;

    res.redirect("/movies");
});

app.get("/movies/delete/:number", (req, res) => {
    let number = req.params.number;

    if (!/^(0|[1-9]\d*)$/.test(number) || !movies[number]) {
        return res.status(404).send("指定された映画が見つかりません");
    }

    movies.splice(number, 1);

    res.redirect("/movies");
});

app.listen(8080, () => {
    console.log("Server running on port 8080");
});
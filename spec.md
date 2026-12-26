# 開発者向け仕様書

## GitHubリポジトリ

本システムのソースコードは，以下のGitHubリポジトリで公開している．

https://github.com/mrhk0522/webpro_06

## ファイル構成

本システムでは，3つのシステムのサーバ側の処理を
app.jsにまとめ，各画面の表示にはEJSを使用する．
EJSファイルはviewsディレクトリに配置する．

| ファイル名 | 役割 |
|---|---|
| app.js | データの管理，ルーティング，CRUD処理 |
| riders.ejs，stands.ejs，movies.ejs | 一覧画面 |
| riders_detail.ejs，stands_detail.ejs，movies_detail.ejs | 詳細画面 |
| riders_create.ejs，stands_create.ejs，movies_create.ejs | 新規登録画面 |
| riders_edit.ejs，stands_edit.ejs，movies_edit.ejs | 編集画面 |

## 1．仮面ライダーシステム

### 1.1 概要
仮面ライダーの情報を管理するWebアプリケーションである．
仮面ライダーの名前，登場作品，変身者，モチーフなどの情報を管理する．

利用者は以下の操作を行うことができる．

- 仮面ライダーの一覧表示
- 仮面ライダーの詳細表示
- 仮面ライダーの新規登録
- 登録済みデータの編集
- 登録済みデータの削除

データはJavaScriptの配列とオブジェクトを用いて管理する．
### 1.2 HTTPメソッドとリソース名一覧

HTTPメソッド | リソース名 | 機能
-|-|-
GET | /riders | 一覧表示
GET | /riders/:number | 詳細表示
GET | /riders/create | 新規登録画面
POST | /riders | 新規登録処理
GET | /riders/edit/:number | 編集画面
POST | /riders/update/:number | 更新処理
GET | /riders/delete/:number | 削除処理

`:number`は配列内のデータの位置を表す．
配列の添字は0から始まる．

### 1.3 データ構造

項目名 | データ型 | 内容
-|-|-
id | Number | ライダーID
name | String | ライダー名
series | String | 登場作品
user | String | 変身者
motif | String | モチーフ
description | String | ライダーの説明

データは以下のようなオブジェクトを配列に格納して管理する．

```javascript
let riders = [
    {
        id: 1,
        name: "仮面ライダークウガ",
        series: "仮面ライダークウガ",
        user: "五代雄介",
        motif: "クワガタムシ",
        description: "古代の戦士クウガの力を持つ仮面ライダー"
    }
];
```

### 1.4 ページ遷移図

```mermaid
stateDiagram-v2
    state "一覧表示（GET /riders）" as List
    state "詳細表示（GET /riders/:number）" as Detail
    state "新規登録画面（GET /riders/create）" as Create
    state "新規登録処理（POST /riders）" as Register
    state "編集画面（GET /riders/edit/:number）" as Edit
    state "更新処理（POST /riders/update/:number）" as Update
    state "削除処理（GET /riders/delete/:number）" as Delete

    [*] --> List

    List --> Detail: ライダー名からリンク
    List --> Create: 追加ボタン

    Create --> Register: 登録ボタン
    Register --> List
    Create --> List: 戻る

    Detail --> Edit: 編集ボタン
    Edit --> Update: 更新ボタン
    Update --> List
    Edit --> Detail: 戻る

    Detail --> Delete: 削除ボタン
    Delete --> List

    Detail --> List: 戻る
```
### 1.5 リソース名ごとの機能の詳細

#### GET /riders

仮面ライダーの一覧を表示する．

- 配列に格納されているデータを取得する．
- ID，ライダー名，登場作品を表形式で表示する．
- ライダー名をクリックすると詳細表示画面へ遷移する．
- 追加ボタンを押すと新規登録画面へ遷移する．

#### GET /riders/:number

指定された仮面ライダーの詳細情報を表示する．

- パスパラメータから対象のデータを取得する．
- ライダー名，登場作品，変身者，モチーフ，説明を表示する．
- 編集ボタンを押すと編集画面へ遷移する．
- 削除ボタンを押すと，削除確認メッセージを表示する．
- OKを選択すると削除処理を実行する．
- キャンセルを選択すると削除処理を中止する．
- 戻るボタンを押すと一覧表示画面へ遷移する．

#### GET /riders/create

仮面ライダーの新規登録画面を表示する．

入力項目は以下のとおりである．

- ライダー名
- 登場作品
- 変身者
- モチーフ
- ライダーの説明

登録ボタンを押すとPOST /ridersにデータを送信する．

#### POST /riders

新しい仮面ライダーのデータを登録する．

- req.bodyから入力されたデータを取得する．
- 他のデータと重複しないIDを付与する．
- 新しいオブジェクトを作成する．
- push()を使用して配列に追加する．
- 登録完了後，一覧表示画面へ遷移する．

#### GET /riders/edit/:number

指定された仮面ライダーの編集画面を表示する．

- パスパラメータから対象のデータを取得する．
- 現在のデータを入力フォームに表示する．
- ID以外の項目を編集できるようにする．
- 更新ボタンを押すと更新処理へ遷移する．

#### POST /riders/update/:number

指定された仮面ライダーの情報を更新する．

- req.paramsから対象データの位置を取得する．
- req.bodyから変更されたデータを取得する．
- 配列内の対象データを書き換える．
- 更新完了後，一覧表示画面へ遷移する．

#### GET /riders/delete/:number

指定された仮面ライダーのデータを削除する．

- req.paramsから対象データの位置を取得する．
- splice()を使用して対象データを削除する．
- 削除完了後，一覧表示画面へ遷移する．

---

## 2．ジョジョスタンドシステム

### 2.1 概要

ジョジョの奇妙な冒険に登場するスタンドの情報を管理するWebアプリケーションである．
スタンド名，本体名，登場する部，能力，射程距離などの情報を管理する．

利用者は以下の操作を行うことができる．

- スタンドの一覧表示
- スタンドの詳細表示
- スタンドの新規登録
- 登録済みデータの編集
- 登録済みデータの削除

データはJavaScriptの配列とオブジェクトを用いて管理する．

### 2.2 HTTPメソッドとリソース名一覧

HTTPメソッド | リソース名 | 機能
-|-|-
GET | /stands | 一覧表示
GET | /stands/:number | 詳細表示
GET | /stands/create | 新規登録画面
POST | /stands | 新規登録処理
GET | /stands/edit/:number | 編集画面
POST | /stands/update/:number | 更新処理
GET | /stands/delete/:number | 削除処理

`:number`は配列内のデータの位置を表す．
配列の添字は0から始まる．

### 2.3 データ構造

項目名 | データ型 | 内容
-|-|-
id | Number | スタンドID
name | String | スタンド名
user | String | スタンド本体名
part | Number | 登場する部
ability | String | スタンド能力
range | String | 射程距離

データは以下のようなオブジェクトを配列に格納して管理する．

```javascript
let stands = [
    {
        id: 1,
        name: "スタープラチナ",
        user: "空条承太郎",
        part: 3,
        ability: "時間を止める",
        range: "近距離"
    }
];
```

### 2.4 ページ遷移図

```mermaid
stateDiagram-v2
    state "一覧表示（GET /stands）" as List
    state "詳細表示（GET /stands/:number）" as Detail
    state "新規登録画面（GET /stands/create）" as Create
    state "新規登録処理（POST /stands）" as Register
    state "編集画面（GET /stands/edit/:number）" as Edit
    state "更新処理（POST /stands/update/:number）" as Update
    state "削除処理（GET /stands/delete/:number）" as Delete

    [*] --> List

    List --> Detail: スタンド名からリンク
    List --> Create: 追加ボタン

    Create --> Register: 登録ボタン
    Register --> List
    Create --> List: 戻る

    Detail --> Edit: 編集ボタン
    Edit --> Update: 更新ボタン
    Update --> List
    Edit --> Detail: 戻る

    Detail --> Delete: 削除ボタン
    Delete --> List

    Detail --> List: 戻る
```

### 2.5 リソース名ごとの機能の詳細

#### GET /stands

スタンドの一覧を表示する．

- 配列に格納されているデータを取得する．
- ID，スタンド名，本体名，登場する部を表形式で表示する．
- スタンド名をクリックすると詳細表示画面へ遷移する．
- 追加ボタンを押すと新規登録画面へ遷移する．

#### GET /stands/:number

指定されたスタンドの詳細情報を表示する．

- パスパラメータから対象のデータを取得する．
- スタンド名，本体名，登場する部，能力，射程距離を表示する．
- 編集ボタンを押すと編集画面へ遷移する．
- 削除ボタンを押すと，削除確認メッセージを表示する．
- OKを選択すると削除処理を実行する．
- キャンセルを選択すると削除処理を中止する．
- 戻るボタンを押すと一覧表示画面へ遷移する．

#### GET /stands/create

スタンドの新規登録画面を表示する．

入力項目は以下のとおりである．

- スタンド名
- スタンド本体名
- 登場する部
- スタンド能力
- 射程距離

登録ボタンを押すとPOST /standsにデータを送信する．

#### POST /stands

新しいスタンドのデータを登録する．

- req.bodyから入力されたデータを取得する．
- 登場する部を数値型に変換する．
- 他のデータと重複しないIDを付与する．
- 新しいオブジェクトを作成する．
- push()を使用して配列に追加する．
- 登録完了後，一覧表示画面へ遷移する．

#### GET /stands/edit/:number

指定されたスタンドの編集画面を表示する．

- パスパラメータから対象のデータを取得する．
- 現在のデータを入力フォームに表示する．
- ID以外の項目を編集できるようにする．
- 更新ボタンを押すと更新処理へ遷移する．

#### POST /stands/update/:number

指定されたスタンドの情報を更新する．

- req.paramsから対象データの位置を取得する．
- req.bodyから変更されたデータを取得する．
- 登場する部を数値型に変換する．
- 配列内の対象データを書き換える．
- 更新完了後，一覧表示画面へ遷移する．

#### GET /stands/delete/:number

指定されたスタンドのデータを削除する．

- req.paramsから対象データの位置を取得する．
- splice()を使用して対象データを削除する．
- 削除完了後，一覧表示画面へ遷移する．

---

## 3．映画システム

### 3.1 概要

映画の情報を管理するWebアプリケーションである．
映画タイトル，ジャンル，公開年，あらすじなどの情報を管理する．

利用者は以下の操作を行うことができる．

- 映画の一覧表示
- 映画の詳細表示
- 映画の新規登録
- 登録済みデータの編集
- 登録済みデータの削除

データはJavaScriptの配列とオブジェクトを用いて管理する．


### 3.2 HTTPメソッドとリソース名一覧

HTTPメソッド | リソース名 | 機能
-|-|-
GET | /movies | 一覧表示
GET | /movies/:number | 詳細表示
GET | /movies/create | 新規登録画面
POST | /movies | 新規登録処理
GET | /movies/edit/:number | 編集画面
POST | /movies/update/:number | 更新処理
GET | /movies/delete/:number | 削除処理

`:number`は配列内のデータの位置を表す．
配列の添字は0から始まる．

### 3.3 データ構造

項目名 | データ型 | 内容
-|-|-
id | Number | 映画ID
title | String | 映画タイトル
genre | String | ジャンル
year | Number | 公開年
description | String | あらすじ

データは以下のようなオブジェクトを配列に格納して管理する．

```javascript
let movies = [
    {
        id: 1,
        title: "インターステラー",
        genre: "SF",
        year: 2014,
        description: "人類の未来のために新たな惑星を探す物語"
    }
];
```

### 3.4 ページ遷移図

```mermaid
stateDiagram-v2
    state "一覧表示（GET /movies）" as List
    state "詳細表示（GET /movies/:number）" as Detail
    state "新規登録画面（GET /movies/create）" as Create
    state "新規登録処理（POST /movies）" as Register
    state "編集画面（GET /movies/edit/:number）" as Edit
    state "更新処理（POST /movies/update/:number）" as Update
    state "削除処理（GET /movies/delete/:number）" as Delete

    [*] --> List

    List --> Detail: 映画タイトルからリンク
    List --> Create: 追加ボタン

    Create --> Register: 登録ボタン
    Register --> List
    Create --> List: 戻る

    Detail --> Edit: 編集ボタン
    Edit --> Update: 更新ボタン
    Update --> List
    Edit --> Detail: 戻る

    Detail --> Delete: 削除ボタン
    Delete --> List

    Detail --> List: 戻る
```

### 3.5 リソース名ごとの機能の詳細

#### GET /movies

映画の一覧を表示する．

- 配列に格納されているデータを取得する．
- ID，映画タイトル，ジャンル，公開年を表形式で表示する．
- 映画タイトルをクリックすると詳細表示画面へ遷移する．
- 追加ボタンを押すと新規登録画面へ遷移する．

#### GET /movies/:number

指定された映画の詳細情報を表示する．

- パスパラメータから対象のデータを取得する．
- 映画タイトル，ジャンル，公開年，あらすじを表示する．
- 編集ボタンを押すと編集画面へ遷移する．
- 削除ボタンを押すと，削除確認メッセージを表示する．
- OKを選択すると削除処理を実行する．
- キャンセルを選択すると削除処理を中止する．
- 戻るボタンを押すと一覧表示画面へ遷移する．

#### GET /movies/create

映画の新規登録画面を表示する．

入力項目は以下のとおりである．

- 映画タイトル
- ジャンル
- 公開年
- あらすじ

登録ボタンを押すとPOST /moviesにデータを送信する．

#### POST /movies

新しい映画のデータを登録する．

- req.bodyから入力されたデータを取得する．
- 公開年を数値型に変換する．
- 他のデータと重複しないIDを付与する．
- 新しいオブジェクトを作成する．
- push()を使用して配列に追加する．
- 登録完了後，一覧表示画面へ遷移する．

#### GET /movies/edit/:number

指定された映画の編集画面を表示する．

- パスパラメータから対象のデータを取得する．
- 現在のデータを入力フォームに表示する．
- ID以外の項目を編集できるようにする．
- 更新ボタンを押すと更新処理へ遷移する．

#### POST /movies/update/:number

指定された映画の情報を更新する．

- req.paramsから対象データの位置を取得する．
- req.bodyから変更されたデータを取得する．
- 公開年を数値型に変換する．
- 配列内の対象データを書き換える．
- 更新完了後，一覧表示画面へ遷移する．

#### GET /movies/delete/:number

指定された映画のデータを削除する．

- req.paramsから対象データの位置を取得する．
- splice()を使用して対象データを削除する．
- 削除完了後，一覧表示画面へ遷移する．

---

## 4．授業で説明されていない技術について

### 4.1 confirm()

#### 概要
確認メッセージを表示し，利用者にOKまたはキャンセルを選択させる関数である．

#### 採用理由
データを削除する前に利用者に確認を行い，
誤操作によるデータの削除を防ぐために採用した．

### 4.2 正規表現

#### 概要
文字列が指定したパターンに一致するかを判定する方法である．

#### 採用理由
URLから取得した値が配列の添字として適切な形式であるかを確認し，
不正な値によるアクセスを防ぐために採用した．

### 4.3 Number.isInteger()

#### 概要
指定された値が整数であるかを判定するメソッドである．

#### 採用理由
ジョジョスタンドシステムの登場する部や映画システムの公開年に，
小数などの不適切な値が登録されることを防ぐために採用した．

### 4.4 res.status()

#### 概要
HTTPレスポンスのステータスコードを設定するメソッドである．

#### 採用理由
不適切な値が入力された場合は400，
指定されたデータが存在しない場合は404を返すことで，
エラーの種類を区別するために採用した．

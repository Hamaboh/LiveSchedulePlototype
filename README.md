# idolive — Live Schedule Prototype

インディーズアイドルのライブ予定を、アーティスト単位で横断して確認できる静的プロトタイプです。

## できること

- 予定されているライブを日付順に一覧表示
- キーワードとエリア（東京 / 大阪 / 名古屋 / 福岡）での絞り込み
- アーティスト一覧と、アーティスト別のライブスケジュール画面
- 各ライブから収集元チケットサイトへ移動する購入ボタン
- モバイルを含むレスポンシブ表示

## 起動方法

依存パッケージはありません。リポジトリのルートで次を実行し、表示されたURLをブラウザで開いてください。

```bash
python3 -m http.server 4173
```

公開用の静的ファイルを作る場合は、次を実行します。

```bash
npm run build
```

## データ連携の設計

現在は2026年12月23日時点の静的なスナップショットです。`registrations.json` はシートのA〜D列が揃った行の写しであり、シートとの自動同期は未実装です。`node scripts/inspect-registrations.mjs` はTicketDiveの登録を確認してローカルに `registration-report.json` を出力し、`node scripts/build-registration-snapshot.mjs` は一致した単日イベントを `registered-data.js` に変換します。複数日公演は出演日を区別できないため自動掲載から除外しています。LivePocketは事前に手動確認したBELLRING少女ハートの情報です。情報の変更や販売終了は自動反映されないため、購入前にリンク先を確認してください。

実装時は `window.LIVE_DATA.events` と同じ形の JSON を収集APIから返す設計です。画面コードを変更せずに、`data.js` を `fetch('/api/events')` に置き換えられます。

イベントレコードに必要な最小項目は以下です。

| 項目 | 用途 |
| --- | --- |
| `id` | イベントの重複排除・更新識別子 |
| `date`, `time` | 開演日時 |
| `title`, `venue`, `area` | 一覧・検索表示 |
| `artistIds` | 正規化済みアーティストへの紐付け |
| `ticketSite`, `ticketUrl` | 収集元の表示と購入導線 |
| `status` | 販売状態 |

複数の購入先がある場合は `tickets` 配列を使用します。各要素は `{ site, url, types }`（券種名の配列）です。同じURLの券種は1ボタンにまとめ、URLが異なれば同じサイトでも別ボタンにします。既存の `ticketSite` / `ticketUrl` 形式も利用できます。サンプルの購入先はサイトトップへの仮リンクです。

本格運用ではイベントごとに `sourceUrl`、最終取得日時、取得元ID、掲載確認状態を保存し、同一イベントの複数チケットサイト情報を正規化・重複排除することを推奨します。

## ファイル構成

```text
index.html    画面の骨組み
styles.css    レスポンシブ対応のスタイル
data.js       交換可能なサンプルデータ層
app.js        ルーティング、検索、描画
scripts/build.mjs 依存なしの静的ビルド
```

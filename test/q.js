// 研修テストの問題（index.html と kekka.html で共通）。ans は正解の番号（0 はじまり）
// テーマ：あやしいチャット・メールを「見極めるコツ」（送り主・文面・URL・アドレス）
window.KENSHU = {
  db: "https://firestore.googleapis.com/v1/projects/it-initiative/databases/kenshu-test/documents/answers",
  storeKey: "kenshu_test_v2",
  questions: [
    {
      tag: "送り主・文面",
      q: "賞与明細のお知らせが2通届きました。あやしいのはどっち？",
      chats: [
        { label: "A", who: "経理　佐藤", ava: "佐", text: "お疲れ様です。冬季賞与の明細をアップしました。いつもの給与システムからご確認ください。" },
        { label: "B", who: "経理　※自動送信", ava: "経", text: "【至急】冬季賞与明細を公開しました。12/10までに下記リンクから確認してください。期限を過ぎると再発行手数料が発生します。", link: "https://s-sakurakai.jp.meisai-check.com/bonus" }
      ],
      opts: ["A があやしい", "B があやしい", "どちらも本物なので大丈夫"],
      ans: 1,
      why: "B は「いつもと違う送り主（※自動送信）」「【至急】・手数料であせらせる」「リンクを押させる」がそろっています。賞与明細は毎回届くもの。いつもの送り主・いつもの書き方かを見れば、毎回問い合わせなくても見分けられます。"
    },
    {
      tag: "URL",
      q: "このURLの“本当の持ち主”はだれ？",
      code: "https://s-sakurakai.jp.meisai-check.com/bonus",
      opts: ["さくら会（s-sakurakai.jp）", "meisai-check.com という別のサイト", "URLだけでは見分けられない"],
      ans: 1,
      why: "持ち主は、最初の「/」の直前の部分の“いちばん右側”で決まります。ここは「meisai-check.com」。左に「s-sakurakai.jp」が付いていても、さくら会とは無関係の別サイトです。"
    },
    {
      tag: "メールアドレス",
      q: "経理からのメール。差出人のアドレスが会社のもの（本物）なのはどれ？（例）",
      opts: ["keiri@s-sakurakai.jp", "keiri@s-sakurakai-jp.com", "keiri@s-sakurakai.jp.co"],
      ans: 0,
      why: "@ のうしろが、いつもの会社のドメイン「s-sakurakai.jp」と1文字でも違えば別物です。「-jp.com」「.jp.co」のように、似せたニセモノがよく使われます。表示名（「経理」など）はだれでも自由に付けられるので、アドレスを見ます。"
    },
    {
      tag: "確かめ方",
      q: "送り主・文面・URLに、いつもと違う点がいくつかありました。いちばん良い確かめ方は？",
      opts: ["チャットのリンクから開いて、中身を見て判断する", "リンクは押さず、いつもの給与システムを自分で（ブックマーク等から）開いて確かめる", "そのチャットに「これは本物ですか？」と返信して聞く"],
      ans: 1,
      why: "あやしいと思ったらリンクは使わず、いつもの入口から自分で開きます。明細が本当にあれば、そこで見られます。返信して聞いても、相手がニセモノなら「本物です」と答えるだけです。"
    }
  ]
};

// 問題の補足表示（チャット見本・URL）をつくる。中身はこのファイルに書いた固定の文章のみ
window.KENSHU.extra = function (it, esc) {
  let h = "";
  if (it.chats) {
    h += '<div class="chats">' + it.chats.map(c => `
      <div class="cbox"><div class="clabel">${esc(c.label)}</div>
        <div class="cmsg"><div class="cava">${esc(c.ava)}</div><div class="cin">
          <div class="cwho">${esc(c.who)}</div>
          <div class="cbub">${esc(c.text)}${c.link ? `<div class="clink">${esc(c.link)}</div>` : ""}</div>
        </div></div></div>`).join("") + "</div>";
  }
  if (it.code) h += `<div class="code">${esc(it.code)}</div>`;
  return h;
};

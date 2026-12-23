// 首頁：點小圖，切換遊戲特色

// 四個特色的資料，順序和小圖的 data-id 一樣（從 0 開始）
var features = [
  {
    img: "img/f-town.webp",
    title: "走訪各地城鎮",
    desc: "帶著商隊走進城鎮，和鎮上的人對話、接下任務。每個地方有不同的居民、店家和故事。"
  },
  {
    img: "img/f-shop.webp",
    title: "低買高賣，跟店家議價",
    desc: "向出貨商進貨，再賣給收貨商。看行情筆記抓準價格，談不攏就議價，還要算好貨車的格子和載重。"
  },
  {
    img: "img/f-quest.webp",
    title: "承接委託",
    desc: "到委託所看看布告欄上貼了什麼，挑一張適合商隊的委託，賺取龍鱗幣。"
  },
  {
    img: "img/f-book.webp",
    title: "用一本帳本管理商隊",
    desc: "任務、記帳、成員和地圖都收在同一本帳本裡。出發之前，先翻開它規劃路線。"
  }
];

$(document).ready(function () {
  $(".thumb").click(function () {
    var f = features[$(this).data("id")];   // 找出點到的是第幾個特色

    $(".thumb").removeClass("on");          // 先取消全部的選取框
    $(this).addClass("on");                 // 再把點到的那個框起來

    // 淡出 → 換內容 → 淡入
    $("#f-img, #f-text").stop(true, true).fadeOut(200).promise().done(function () {
      $("#f-img").attr("src", f.img);
      $("#f-title").text(f.title);
      $("#f-desc").text(f.desc);
      $("#f-img, #f-text").fadeIn(300);
    });
  });
});

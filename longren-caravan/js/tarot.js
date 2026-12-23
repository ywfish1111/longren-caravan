// 塔羅占卜：抽牌、翻牌、重來
// 牌的資料在 cards.js 的 cards 陣列裡

var places = ["啟程", "途中", "抵達"];     // 抽三張時，每個位置的名稱

$(document).ready(function () {

  // 第一步：按「抽一張」或「抽三張」
  $(".draw").click(function () {
    var count = $(this).data("count");      // 要抽幾張
    var deck = cards.slice();               // 複製一副牌，原本的牌不會被動到

    $("#cards").empty();                    // 清空桌面

    for (var i = 0; i < count; i++) {
      // 隨機選一個號碼，把那張牌從牌堆拿出來，所以不會抽到重複的
      var n = Math.floor(Math.random() * deck.length);
      var card = deck.splice(n, 1)[0];

      var place = "今日運勢";
      if (count == 3) {
        place = places[i];
      }

      // 做出一張蓋著的牌，放到桌面上
      $("#cards").append(
        '<div class="slot">' +
          '<h2>' + place + '</h2>' +
          '<button class="card" aria-label="翻開這張牌">' +
            '<img class="back" src="img/cards/back.webp" alt="蓋著的牌">' +
            '<img class="front" src="img/cards/' + card.id + '.webp" alt="' + card.name + '">' +
          '</button>' +
          '<div class="result">' +
            '<h3>' + card.name + '</h3>' +
            '<p class="event">' + card.event + '</p>' +
            '<p>' + card.text + '</p>' +
          '</div>' +
        '</div>'
      );
    }

    $("#choose").hide();
    $("#cards").css("display", "flex").hide().fadeIn(500);
    $("#hint").text("點一下牌，把它翻開。");
  });

  // 第二步：點牌翻面
  // 牌是後來才加進去的，所以要用 on() 才抓得到
  $("#cards").on("click", ".card", function () {
    $(this).addClass("open");                                     // CSS 會讓牌轉過來
    $(this).next(".result").delay(500).animate({ opacity: 1 }, 400);  // 等牌轉完再顯示牌義

    // 全部翻開之後，顯示「再抽一次」
    if ($(".card").length == $(".card.open").length) {
      $("#hint").text("願你的車隊一路平安。");
      $("#again").delay(900).fadeIn(400);
    }
  });

  // 第三步：收牌重來
  $("#again").click(function () {
    $("#again").hide();
    $("#cards").fadeOut(300, function () {
      $("#cards").empty();
      $("#choose").fadeIn(300);
      $("#hint").text("想著你的旅途，選擇要抽幾張。");
    });
  });

});

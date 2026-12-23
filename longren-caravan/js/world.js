// 世界與角色頁

// 角色資料，順序和頭像的 data-id 一樣（從 0 開始）
var people = [
  {
    img: "img/hero-m.webp", name: "主角（男）", role: "龍人商隊的一員",
    desc: "十八歲的年輕龍人。聖歷 5309 年秋天，他的故事從這裡開始。"
  },
  {
    img: "img/hero-f.webp", name: "主角（女）", role: "龍人商隊的一員",
    desc: "十八歲的年輕龍人。聖歷 5309 年秋天，她的故事從這裡開始。"
  },
  {
    img: "img/selvis.webp", name: "賽爾維斯", role: "聖都最高榮譽騎士，魔劍士",
    desc: "庫斯托家族的繼承人，身高 205 公分。極端冷靜克制，擅長把情緒變成問題再解決掉。受傷之後，他的右手長年纏著繃帶。"
  },
  {
    img: "img/liesel.webp", name: "莉賽爾", role: "教會盾衛",
    desc: "賽爾維斯的妹妹，能舉起比自己更大的盾。喜歡市集、美食和冒險小說，常常把零用錢花光。被哥哥護著長大，現在換她護著哥哥。"
  },
  {
    img: "img/baiyu.webp", name: "白羽", role: "神女",
    desc: "快速魔法與生活魔法的奠基人。她時常遊歷各地，卻很少干預世界的變化。給人的印象很冷漠，內心其實善良溫暖。"
  },
  {
    img: "img/nex.webp", name: "涅克斯", role: "異端神選者",
    desc: "十二神選者之一，卻是一名魔族。總是面帶微笑、照顧身邊的每個人，但絕不容許任何人在他面前提起異教。"
  }
];

$(document).ready(function () {
  $("#c-desc").text(people[0].desc);        // 一開始先顯示主角

  // 四種龍人：按一下展開，再按一下收起來
  $(".kin button").click(function () {
    $(this).next("p").slideToggle(300);
    $(this).parent().toggleClass("open");
  });

  // 角色：點頭像換立繪和介紹
  $(".face").click(function () {
    var p = people[$(this).data("id")];

    $(".face").removeClass("on");
    $(this).addClass("on");

    $("#c-img, .cast-text").stop(true, true).fadeOut(200).promise().done(function () {
      $("#c-img").attr("src", p.img);
      $("#c-name").text(p.name);
      $("#c-role").text(p.role);
      $("#c-desc").text(p.desc);
      $("#c-img, .cast-text").fadeIn(300);
    });
  });
});

// 初期状態をまとめて管理する関数
function hideAllStep2() {
  document.querySelectorAll(
    "#step2-progress, #step2-beforeafterBtn, #step2-explanatoryBtn, #step2-disasterBtn"
  ).forEach(el => el.style.display = "none");
};

function resetToStart() {
  document.getElementById("startBtn").style.display = "block";
  document.getElementById("step1").style.display = "none";
  hideAllStep2();
  document.getElementById("result").style.display = "none";

  const img = document.getElementById("resultImage");
  img.src = "";
  img.alt = "";
}

// ページ読み込み時は必ず初期状態
resetToStart();


// スタートボタン
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("startBtn").style.display = "none";
  document.getElementById("step1").style.display = "block";
});


// STEP1: 目標選択ボタン
// STEP1: 出来高系の分岐
document.getElementById("ProgressBtn").addEventListener("click", () => {
  document.getElementById("step1").style.display = "none";
  document.getElementById("step2-progress").style.display = "block";
});

//STEP1: 施工前後系の分岐
document.getElementById("BeforeafterBtn").addEventListener("click", () => {
  document.getElementById("step1").style.display = "none";
  document.getElementById("step2-beforeafterBtn").style.display = "block";
});

//STEP１: 説明資料系の分岐
document.getElementById("ExplanatoryBtn").addEventListener("click", () => {
  document.getElementById("step1").style.display = "none";
  document.getElementById("step2-explanatoryBtn").style.display = "block";
});

//STEP1: 災害記録系の分岐
document.getElementById("DisasterBtn").addEventListener("click", () => {
  document.getElementById("step1").style.display = "none";
  document.getElementById("step2-disasterBtn").style.display = "block";
});



// STEP2：最終ルート
document.querySelectorAll(".routeBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    const route = btn.dataset.route;

    hideAllStep2();

    // ルートと画像の対応表
    const imageMap = {
      //出来高系
      "模倣呼吸型": "./images/模倣呼吸型レンタル_タコルート.png",
      "不安回避型": "./images/不安回避型レンタル_ヒヨコルート.png",
      "基礎再現型": "./images/基礎再現型レンタル_ヒツジルート.png",
      "探求志向型": "./images/探求志向型レンタル_コイヌルート.png",

      //施工前後準備系
      "高精度現況可視化型": "./images/高精度現況可視化型レンタル_ドルフィンルート.png",
      "問題発見型": "./images/問題発見型レンタル_闘牛ルート.png",

      //説明資料系
      "基本用": "./images/基本用レンタル_ドラゴンルート.png",
      "高品質型": "./images/高品質型レンタル_イーグルルート.png",

      //災害記録系
      "速報型": "./images/速攻型レンタル_カナリアルート.png",
      "現地3Dモデル": "./images/現地3Dモデル型レンタル_カメレオンルート.png",
      "高精度解析型": "./images/高精度解析型レンタル_フクロウルート.png"
    };

    const img = document.getElementById("resultImage");
    img.src = imageMap[route];
    img.alt = route;

    document.getElementById("result").style.display = "block";
  });
});


// 最初に戻るボタン
document.getElementById("restartBtn").addEventListener("click", () => {
  resetToStart();
});

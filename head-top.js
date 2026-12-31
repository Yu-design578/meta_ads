/* ============================================================
   head-top.js — <head>の一番上から読み込むタグ用ファイル
   ------------------------------------------------------------
   【ここに入れるタグの基準】
   ページ読み込みの最初期に動かしたいもの。
   例：Meta Pixel、GTM、Cookie同意管理ツールなど。
   「離脱の早いLPでも最初の1秒で発火してほしい」タグはここ。

   index.html側は <head> の先頭付近で
   <script src="head-top.js"></script>
   を読み込むだけにして、本体コードはこちらにまとめます。

   ピクセルID: 1187705726936785 設定済み
   ※ index.html内の <noscript> 部分も同じIDにしてあります
     （noscriptタグの仕組み上、ここだけはJSファイルに書けません）
   ============================================================ */

(function () {
  var PIXEL_ID = '1187705726936785';

  // --- Meta Pixel ベースコード ---
  !function(f,b,e,v,n,t,s){
    if(f.fbq)return;
    n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
    t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');

  // イベント関数（trackLineRegisterなど）は events.js に分けてあります。
  // このファイルはベースコード専用にして、基本的に今後は触りません。

})();

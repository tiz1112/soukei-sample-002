// 画像の読み込み:img フォルダの画像 → なければ灰色の仮の枠(kari フォルダ)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('img[data-k]').forEach(function (im) {
    var k = im.getAttribute('data-k'), done = false;
    im.addEventListener('error', function () {
      if (done) return; done = true; im.src = 'kari/' + k + '.svg';
    });
    im.src = 'img/' + k + '.jpg';
  });
});

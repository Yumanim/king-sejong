/* =========================================================
   사진을 못 불러왔을 때 안내 상자로 바꿔 주는 파일
   인터넷이 끊기면 위키미디어 사진이 안 열려요.
   그러면 사진이 든 <figure>에 'ach-failed' 이름표를 붙이고,
   style.css가 그 이름표를 보고 안내 상자를 보여 줘요.

   이 파일은 <head>에서 defer 없이 바로 실행해요.
   사진보다 먼저 '감시'를 시작해야 처음부터 실패한 사진도 잡을 수 있거든요.
   ========================================================= */
document.addEventListener('error', function (e) {
  var img = e.target;
  if (img.tagName !== 'IMG') return;
  var figure = img.closest('figure');
  if (figure) figure.classList.add('ach-failed');
}, true); /* true: 사진의 error는 위로 퍼지지 않아서, 내려가는 길(캡처 단계)에서 잡아요 */

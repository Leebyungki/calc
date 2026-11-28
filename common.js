// 공통 함수
function won(n){return Math.round(n).toLocaleString('ko-KR')+'원'}
function num(id){var v=document.getElementById(id).value.replace(/[^0-9.]/g,'');return v?parseFloat(v):0}
// 금액 입력칸에 쉼표 자동
document.addEventListener('input',function(e){
  if(e.target.classList&&e.target.classList.contains('money')){
    var raw=e.target.value.replace(/[^0-9]/g,'');
    e.target.value=raw?parseInt(raw,10).toLocaleString('ko-KR'):'';
  }
});
function show(id,html){var el=document.getElementById(id);el.innerHTML=html;el.classList.add('show');el.scrollIntoView({behavior:'smooth',block:'nearest'})}

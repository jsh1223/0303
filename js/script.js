$(".m_nav").hide();
$(".m_btn").click(function(){
    $(".m_nav").slideToggle()
})
/* Toggle 기능 Toggle:나왔다가 사라졌다가
slideToggle()--> slideUp() <-> slideDown()
fadeToggle()--> fadeIn() <-> fadeOut()
Toggle()--> show() <-> hide()
toggleClass('클래스이름') --> addCladd('클래스명') <-> removeClass('클래스명') 
*/ 
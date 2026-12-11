$(document).ready(function () {
  // lenis 스크롤
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  
  // Hero
  gsap.set('.sc-hero',{autoAlpha:0});
  gsap.set('.sc-hero .title-box .text span', {yPercent: 100, autoAlpha:0});
  gsap.set('.scroll-mark', {autoAlpha: 0, scale: 0.1});
  gsap.set('#header', {autoAlpha: 0});

  function heroMotions() {
    const hero = gsap.timeline({delay:0.5});
    hero
    .to('.sc-hero',0.1,{autoAlpha:1})
    .to('#header', 0.8, {autoAlpha: 1}, '<')
    .to('.scroll-mark', 0.8, {autoAlpha: 1, scale: 1}, '<')
    .to('.sc-hero .title-box .text span', 0.8, {yPercent: 0, autoAlpha:1}, '<');
  }
  heroMotions();


  // All Works Slider
  gsap.set(".sc-all-works .inner",{autoAlpha:0});
  gsap.set(".sc-all-works .all-works-slider .slide-container .slide-box:first-child", {xPercent:-10});
  gsap.set(".sc-all-works .all-works-slider .slide-container .slide-box:nth-child(2)", {xPercent:6});
  gsap.set(".sc-all-works .all-works-slider .slide-container .slide-box:nth-child(3)", {xPercent:-14});
  const projectSlider = gsap.timeline({
    scrollTrigger: {
      trigger: ".sc-all-works",
      start: "0% 100%",
      end: "100% 0%",
      scrub: 1,
      // markers:true
    }
  });
  projectSlider
  .to(".sc-all-works .all-works-slider .slide-container .slide-box:first-child",{xPercent:-67},"move")
  .to(".sc-all-works .all-works-slider .slide-container .slide-box:nth-child(2)",{xPercent:67},"move")
  .to(".sc-all-works .all-works-slider .slide-container .slide-box:nth-child(3)",{xPercent:-62},"move");

  const section = document.querySelector('.sc-all-works .text-box');

  gsap.to(".sc-all-works .inner",{autoAlpha:1,
    scrollTrigger:{
      trigger: ".sc-all-works",
      start: "0% 80%",
      end: "100% 0%",
      // scrub: 1,
      // markers:true,
      toggleActions: "play none none reverse",
      onEnter:() => countAnimation(),

    }
  });
  // 카운팅 스크립트
  function countAnimation(){
      if(!section) return;
      section.querySelectorAll('.count').forEach(function(el){
          const value = el.dataset.number;
          if(!value) return;
          el.innerHTML = '';
          [...value].forEach(function(char){
              if(!/[0-9]/.test(char)){
                  const symbol = document.createElement('span');
                  symbol.className = 'symbol';
                  symbol.textContent = char;
                  el.appendChild(symbol);
                  return;
              }
              const digit = document.createElement('span');
              digit.className = 'digit';
              const list = document.createElement('span');
              list.className = 'digit_list';
              for(let i = 0; i < 20; i++){
                  const number = document.createElement('i');
                  number.textContent = i % 10;
                  list.appendChild(number);
              }
              digit.appendChild(list);
              el.appendChild(digit);
              requestAnimationFrame(function(){
                  requestAnimationFrame(function(){
                      list.style.transform = 'translateY(-' + (10 + Number(char)) + 'em)';
                  });
              });
          });
      });
  }




  // Latest Works (최근 프로젝트)
  // const latestWorksEls = document.querySelectorAll('.sc-works .latest-works .project-item');

  // latestWorksEls.forEach(function (latestWorks, index) {
  //   const latest = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: latestWorks,
  //       start: '0% 0%',
  //       end: '100% 0%',
  //       scrub: 1
  //       // markers:true
  //     }
  //   });

  //   latest
  //   .to(latestWorks, {scale: 0.8}, '<')
  //   .to(latestWorks, {filter: 'blur(5px)'}, '<+=.3');
  // });



  // 썸네일 시퀀스
const $imgs = $('.sc-works .latest-works .project-item .thumb-box.sequence img');
const delay = 1800;

// 초기 실행
$imgs.each(function(i, el){
    setTimeout(function(){
        $(el).addClass('active').siblings().removeClass('active');
    }, i * delay);
});

// 반복 실행
setInterval(function(){
    $imgs.each(function(i, el){
        setTimeout(function(){
            $(el).addClass('active').siblings().removeClass('active');
        }, i * delay);
    });
}, $imgs.length * delay); 


  // Career-Project (실무 프로젝트)
  mediaQuery = window.matchMedia('(min-width: 768px)');

  function careerThumb(e) {
    if (e.matches) {
      // 768px 이상
      $('.sc-works .career-works .link-project').hover(function () {
        const career = $(this).data('career');
        $(career).toggleClass('on');
        $('#cursor .img-box').toggleClass('on');
        $('#cursor .ic-cursor').toggleClass('hide');
      });
    } else {
      // 768px 미만일 때 초기화
      $('.sc-works .career-works .link-project').off('mouseenter mouseleave'); 
      $('.sc-works .career-works .link-project').each(function () {
        career = $(this).data('career');
        $(career).removeClass('on');
      });
      $('#cursor .img-box').removeClass('on');
      $('#cursor .ic-cursor').removeClass('hide');
    }
  }
  mediaQuery.addEventListener('change', careerThumb);
  careerThumb(mediaQuery);



  // contact
  gsap.set('.sc-contact .title-box .text', {xPercent: 0});
  const contact = gsap.timeline({
    scrollTrigger: {
      trigger: '.sc-contact .video-box',
      start: '75% 75%',
      end: '100% 60%',
      scrub: 1
      // markers:true
    }
  });
  contact
  .from('.sc-contact .title-box .text.first', {xPercent: -170}, '<')
  .from('.sc-contact .title-box .text.third', {xPercent: 103}, '<');

  

  // thisYear
  const thisYearEls = document.querySelectorAll('.this-year');
  thisYearEls.forEach(function (thisYearEl) {
    thisYearEl.textContent = new Date().getFullYear();
  });
});

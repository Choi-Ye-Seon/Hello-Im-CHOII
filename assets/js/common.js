  $(document).ready(function () {
  
    // cursor pointer
    let mediaQuery = window.matchMedia('(min-width: 768px)');

    function cursorPointer(e) {
      if (e.matches) {
        // window 768px 이상
        $(document).mousemove(function (e) {
          const xVal = e.clientX;
          const yVal = e.clientY;

          gsap.to('#cursor', {
            x: xVal,
            y: yVal,
            duration: 0.1
          });
        });

        // a, button hover 시, pointer 효과
        $('a, button').hover(
          function () {
            $('#cursor .ic-cursor').addClass('pointer');
          },
          function () {
            $('#cursor .ic-cursor').removeClass('pointer');
          }
        );
      } else {
        // window 768px 미만
        $(document).off('mousemove');
        $('a, button').off('mouseenter mouseleave');
      }
    }
    cursorPointer(mediaQuery);
    mediaQuery.addEventListener('change', cursorPointer);



    // top btn
    $('#toTop').click(function () {
      lenis.scrollTo(0, {
        duration: 1
      });
    });

    // top btn 노출 컨트롤
    let toTop;
    function toTopHandle() {
      toTop = ScrollTrigger.create({
        trigger: '#container',
        start: '0% 0%',
        endTrigger: '#footer',
        end: '100% 100%',
        // markers: true,
        onUpdate: function (self) {
          // console.log(self);
          const direction = self.direction;
          if (direction === 1) {
            $('#toTop').removeClass('show');
          } else {
            $('#toTop').addClass('show');
          }
        },
        onLeaveBack: function () {
          $('#toTop').removeClass('show');
        }
      });
    }

    toTopHandle();
    window.addEventListener('resize', function () {
      toTop.refresh();
    });


    // Header btn-menu / toggleClass
    $('#header .btn-menu').click(function () {
      $('#header').toggleClass('active');
      $('html').toggleClass('fixed');

      if($("#header").hasClass('active')){
        lenis.stop();
      }else{
        lenis.start();
      }
    });

    $('#header h1').click(function(){
      if($("#header").hasClass('active')){
        $("#header").removeClass('active');
        lenis.start();
      }
    });

    // nav click 섹션 이동
    $('#header .link-menu').click(function () {
      $('#header').removeClass('active');
      $('html').removeClass('fixed');
      lenis.start();

      const navLink = $(this).data('target');
      lenis.scrollTo(navLink);
    });

    // 서브메뉴 open/close
    $('#pc_menu .menu-item').hover(
      function () {
        $(this).find('.sub-menu').fadeIn();
      },
      function () {  
        $(this).find('.sub-menu').fadeOut();
      }
    );
  });

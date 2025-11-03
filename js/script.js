window.addEventListener('DOMContentLoaded',function(){

  // カラー名アニメーション
  gsap.utils.toArray('.product-info-ph-text').forEach((element) => {
    ScrollTrigger.create({
      trigger: element,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        setTimeout(() => {
          element.classList.add('is-active');
        }, 200);
      }
    });
  });

  // スタイル画像 アニメーション
  gsap.utils.toArray('.js-fade, .js-clip, .product-info-woman, .product-info-copy').forEach((element) => {
    ScrollTrigger.create({
      trigger: element,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        setTimeout(() => {
          element.classList.add('is-active');
        }, 200);
      }
    });
  });

  // ヘッダースライダー
  const swiper = new Swiper('.header-slide', {
    loop: true,
    effect: 'flip',
    speed: 800,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
  });


  // スタイルのスライダー
  const swipers = [];
  for (let i = 1; i <= 6; i++) {
    const swiper = new Swiper(`.style${i} .swiper`, {
      loop: true,
      effect: 'flip',
      speed: 800,
      longSwipes: false,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: `.style${i} .swiper-pagination`,
        clickable: true,
      },
    });
    swipers.push(swiper);
  }
})
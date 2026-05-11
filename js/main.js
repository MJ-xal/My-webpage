document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 个人开发者主页已加载');

  // 导航栏滚动效果
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scroll');
    } else {
      navbar.classList.remove('scroll');
    }
  });

  // 滚动导航高亮
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-menu a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = window.scrollY;
      const offset = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      if (top >= offset && top < offset + height) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // 滚动渐入动画
  const observeSections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  observeSections.forEach(section => {
    observer.observe(section);
  });

  // ================== 联系弹窗功能 ==================
  const wechatBtn = document.getElementById('wechatBtn');
  const emailBtn = document.getElementById('emailBtn');
  const wechatModal = document.getElementById('wechatModal');
  const emailModal = document.getElementById('emailModal');
  const closeBtns = document.querySelectorAll('.modal-close');

  wechatBtn.addEventListener('click', () => {
    wechatModal.classList.add('show');
  });

  emailBtn.addEventListener('click', () => {
    emailModal.classList.add('show');
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      wechatModal.classList.remove('show');
      emailModal.classList.remove('show');
      projectModal.classList.remove('show');
    });
  });

  window.addEventListener('click', (e) => {
    if (e.target === wechatModal) wechatModal.classList.remove('show');
    if (e.target === emailModal) emailModal.classList.remove('show');
    if (e.target === projectModal) projectModal.classList.remove('show');
  });

  // ================== 项目点击 → 浮动乱跑文字 ==================
const projectCards = document.querySelectorAll('.project-card');
const floatText = document.createElement('div');
floatText.id = 'floatingText';
document.body.appendChild(floatText);

let isRunning = false;
let animationId = null;

projectCards.forEach(card => {
  card.addEventListener('click', () => {
    const type = card.dataset.desc;
    let txt = '';
    if (type === '1') txt = '别急，我还懒得上传呢～';
    if (type === '2') txt = '先占个坑，上传这种事再说叭';
    if (type === '3') txt = '正在摸鱼，暂未上传，敬请谅解😎';

    floatText.textContent = txt;
    floatText.style.display = 'block';
    isRunning = true;

    // 初始随机位置
    let x = window.innerWidth / 2 - floatText.offsetWidth / 2;
    let y = window.innerHeight / 2 - floatText.offsetHeight / 2;

    // 随机速度
    let dx = (Math.random() - 0.5) * 6;
    let dy = (Math.random() - 0.5) * 6;

    // 乱跑动画
    function animate() {
      if (!isRunning) return;

      x += dx;
      y += dy;

      // 碰壁反弹
      if (x <= 0 || x >= window.innerWidth - floatText.offsetWidth) dx = -dx;
      if (y <= 0 || y >= window.innerHeight - floatText.offsetHeight) dy = -dy;

      floatText.style.left = x + 'px';
      floatText.style.top = y + 'px';

      animationId = requestAnimationFrame(animate);
    }
    cancelAnimationFrame(animationId);
    animate();
  });
});

// 点击任意位置关闭乱跑文字
document.addEventListener('click', (e) => {
  if (!e.target.closest('.project-card')) {
    isRunning = false;
    floatText.style.display = 'none';
    cancelAnimationFrame(animationId);
  }
});
});
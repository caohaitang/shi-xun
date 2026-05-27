// 获取轮播图元素
const slide = document.querySelector('.carousel-slide');
const images = document.querySelectorAll('.carousel-slide img');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// 轮播图索引与定时器
let index = 0;
let timer;

// 克隆第一张图片放到末尾，实现无缝轮播
const firstClone = images[0].cloneNode(true);
slide.appendChild(firstClone);

// 自动播放函数
function autoPlay() {
    timer = setInterval(() => {
        nextSlide();
    }, 3000); // 3秒切换一次
}

// 下一张图片
function nextSlide() {
    index++;
    slide.style.transition = "transform 0.5s ease";
    slide.style.transform = `translateX(${-index * 100}%)`;

    // 无缝轮播重置
    if (index === images.length) {
        setTimeout(() => {
            index = 0;
            slide.style.transition = "none";
            slide.style.transform = `translateX(0)`;
        }, 500);
    }
}

// 上一张图片
function prevSlide() {
    if (index === 0) {
        index = images.length;
        slide.style.transition = "none";
        slide.style.transform = `translateX(${-index * 100}%)`;
        setTimeout(() => {
            index--;
            slide.style.transition = "transform 0.5s ease";
            slide.style.transform = `translateX(${-index * 100}%)`;
        }, 10);
        return;
    }
    index--;
    slide.style.transform = `translateX(${-index * 100}%)`;
}

// 按钮点击事件
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// 鼠标悬停暂停轮播，离开继续播放
const carousel = document.querySelector('.carousel-container');
carousel.addEventListener('mouseenter', () => clearInterval(timer));
carousel.addEventListener('mouseleave', autoPlay);

// 页面加载启动自动播放
window.addEventListener('load', autoPlay);

// 功能按钮弹窗提示
function showAlert(text) {
    alert(`你点击了：${text}`);
}
// Khởi tạo particles.js cho background động
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 80,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#00d4ff"
        },
        "shape": {
            "type": "circle",
            "stroke": {
                "width": 0,
                "color": "#000000"
            },
            "polygon": {
                "nb_sides": 5
            }
        },
        "opacity": {
            "value": 0.5,
            "random": false,
            "anim": {
                "enable": false,
                "speed": 1,
                "opacity_min": 0.1,
                "sync": false
            }
        },
        "size": {
            "value": 3,
            "random": true,
            "anim": {
                "enable": false,
                "speed": 40,
                "size_min": 0.1,
                "sync": false
            }
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#00d4ff",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 6,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": false,
                "rotateX": 600,
                "rotateY": 1200
            }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "repulse"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 400,
                "line_linked": {
                    "opacity": 1
                }
            },
            "bubble": {
                "distance": 400,
                "size": 40,
                "duration": 2,
                "opacity": 8,
                "speed": 3
            },
            "repulse": {
                "distance": 200,
                "duration": 0.4
            },
            "push": {
                "particles_nb": 4
            },
            "remove": {
                "particles_nb": 2
            }
        }
    },
    "retina_detect": true
});

// Khởi tạo Typed.js cho hiệu ứng typing
const typed = new Typed('#typing-text', {
    strings: [
        'Chúc mừng sinh nhật bạn! 🎉',
        'Hy vọng bạn có một ngày tuyệt vời!',
        'Chúc bạn luôn vui vẻ và hạnh phúc! 😊'
    ],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    showCursor: false
});

// Xử lý sự kiện nút mở quà
document.getElementById('open-gift').addEventListener('click', function() {
    // Phát nhạc sinh nhật
    const music = document.getElementById('birthday-music');
    music.play();

    // Hiện pháo hoa bằng canvas-confetti
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });

    // Hiện nội dung quà
    const giftContent = document.getElementById('gift-content');
    giftContent.classList.remove('hidden');

    // Hiện message đầu tiên
    setTimeout(() => {
        document.getElementById('message').classList.add('show');
    }, 500);

    // Hiện message thứ hai
    setTimeout(() => {
        document.getElementById('message2').classList.remove('hidden');
        document.getElementById('message2').classList.add('show');
    }, 1500);

    // Hiện message thứ ba
    setTimeout(() => {
        document.getElementById('message3').classList.remove('hidden');
        document.getElementById('message3').classList.add('show');
    }, 2500);

    // Khởi tạo slideshow
    initSlideshow();
});

// Hàm khởi tạo slideshow
function initSlideshow() {
    const images = document.querySelectorAll('#slideshow img');
    let currentIndex = 0;

    function showImage(index) {
        images.forEach((img, i) => {
            img.style.display = i === index ? 'block' : 'none';
        });
    }

    showImage(currentIndex);

    setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }, 3000); // Chuyển ảnh mỗi 3 giây
}
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const ASSETS_PATH = 'assets/';

// Настройки 8 сцен по порядку для каждого .tab-item
const rawScenes = [
    {
        audio: 'small angry guy.wav',
        video: 'small-angry-guy.webm',
        colors: ['#5486EAff', 'rgb(44, 70, 157)', '#132275ff', '#000000ff', '#4A557Cff'], // убрал лишнюю #
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 175,
        imgSpeed: 135
    },
    {
        audio: 'robot_fun_clips.wav',
        video: 'robot_fun_clips.webm',
        colors: ['rgb(153, 134, 115)', 'rgb(190, 226, 253)', 'rgb(66, 25, 60)', 'rgb(56, 89, 122)', 'rgb(69, 58, 72)'],
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 160,
        imgSpeed: 200
    },
    {
        audio: 'plane_clips.wav',
        video: 'plane_clips.webm',
        colors: ['rgb(15, 148, 249)', 'rgb(0, 0, 49)', 'rgb(41, 55, 143)', '#031A8Dff'],
        images: ['1_sad.png', '2_sad.png', '3_sad.png'], // заменил на реальные файлы из папки
        bgSpeed: 100,
        imgSpeed: 500
    },
    {
        audio: 'robot_evil_clips.wav',
        video: 'robot_evil_clips.webm',
        colors: ['rgb(147, 147, 147)','rgb(0, 0, 0)','rgb(48, 48, 48)'],
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'], // заменил на реальные файлы
        bgSpeed: 300,
        imgSpeed: 130
    },
    {
        audio: 'red_clips_music.wav',
        video: 'red_clips.webm',
        colors: ['#010013ff', 'rgb(51, 5, 5)', '#1A031Bff', '#F16448ff'],
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 120,
        imgSpeed: 460
    },
    {
        audio: 'robots_clips.wav',
        video: 'robots_clips.webm',
        colors: ['#AFA29Aff', '#FFE6CFff', '#FD379Bff', 'rgb(72, 84, 111)', '#FEDD4Fff'],
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 300,
        imgSpeed: 135
    },
    {
        audio: 'red_phone_clips.wav',
        video: 'red_phone_clips.webm',
        colors: ['#E41210ff', '#FFFEF5ff', '#322C43ff', '#DEB02Fff'],
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 150,
        imgSpeed: 400
    },
    {
        audio: 'drinomino_clips.wav',
        video: 'drinomino_clips.webm',
        colors: ['rgb(186, 37, 39)', 'rgb(200, 217, 236)', '#162017ff', 'rgb(76, 195, 255)', '#FFFEFFff'],
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 450,
        imgSpeed: 145
    }
];

// Блок scenes ДОЛЖЕН быть здесь (сразу после rawScenes, а не внизу файла)
const scenes = rawScenes.map(scene => ({
    audio: new Audio(ASSETS_PATH + scene.audio),
    video: ASSETS_PATH + scene.video,
    colors: scene.colors,
    images: scene.images.map(img => ASSETS_PATH + img),
    bgSpeed: scene.bgSpeed || 175,
    imgSpeed: scene.imgSpeed || 135
}));

const defaultBgColor = '#191970';
let selectedIndex = 0;
let isPlaying = false;

const tabItems = document.querySelectorAll('.tab-item');

if (tabItems.length > 0) {
    tabItems[0].classList.add('active');
}

tabItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        if (isPlaying) return;

        tabItems.forEach(el => el.classList.remove('active'));
        item.classList.add('active');

        selectedIndex = index;
    });
});

const sceneImage = document.createElement('img');
sceneImage.classList.add('scene-image');

const sceneVideo = document.createElement('video');
sceneVideo.classList.add('scene-video');
sceneVideo.loop = true;
sceneVideo.muted = true;
sceneVideo.playsInline = true;

const equalizer = document.createElement('div');
equalizer.classList.add('equalizer');
for (let k = 0; k < 12; k++) {
    equalizer.appendChild(document.createElement('span'));
}

const big_button = document.querySelector('.page_name');

big_button.addEventListener('click', async () => {
    if (isPlaying) return;
    isPlaying = true;

    const currentScene = scenes[selectedIndex] || scenes[0];
    const currentMusic = currentScene.audio;

    currentMusic.currentTime = 0;
    try {
        await currentMusic.play();
    } catch (err) {
        console.error('Не удалось включить звук:', err);
        isPlaying = false;
        return;
    }

    document.body.append(equalizer);

    // Первое видео слева
    sceneVideo.src = currentScene.video;
    sceneVideo.style.left = '15%';
    document.body.append(sceneVideo);
    sceneVideo.currentTime = 0;
    sceneVideo.play();

    // Второе видео справа
    const sceneVideo2 = sceneVideo.cloneNode();
    sceneVideo2.muted = true;
    sceneVideo2.style.left = '85%';
    document.body.append(sceneVideo2);
    sceneVideo2.currentTime = 0;
    sceneVideo2.play();

    // Центральная картинка
    const currentImages = currentScene.images;
    sceneImage.src = currentImages[0];
    document.body.append(sceneImage);

    let imgIndex = 1;
    const imageTimer = setInterval(() => {
        sceneImage.src = currentImages[imgIndex];
        imgIndex = (imgIndex + 1) % currentImages.length;
    }, currentScene.imgSpeed);

    // Мигание фоном
    const currentColors = currentScene.colors;
    let i = 0;
    while (!currentMusic.ended && !currentMusic.paused) {
        document.body.style.backgroundColor = currentColors[i];
        await sleep(currentScene.bgSpeed);
        i = (i + 1) % currentColors.length;
    }

    // Возвращаем всё в исходное состояние в конце трека
    clearInterval(imageTimer);
    document.body.style.backgroundColor = defaultBgColor;
    sceneVideo.pause();
    sceneVideo.remove();
    sceneVideo2.pause();
    sceneVideo2.remove();
    sceneImage.remove();
    equalizer.remove();

    isPlaying = false;
});

const image = document.querySelector('.image');
if (image) {
    image.addEventListener('click', () => {
        /* инпут и если lnly то ава */
    });
}

// Автоматически добавляем 'assets/' ко всем картинкам в HTML
document.querySelectorAll('img').forEach(img => {
    const currentSrc = img.getAttribute('src');
    if (currentSrc && !currentSrc.startsWith(ASSETS_PATH) && !currentSrc.startsWith('http') && !currentSrc.startsWith('data:')) {
        img.src = ASSETS_PATH + currentSrc;
    }
});

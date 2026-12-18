const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const ASSETS_PATH = 'assets/';
const PHRASE_BOARD_SRC = `${ASSETS_PATH}phrase board.jpg`;

const IMG_SAD = ['1_sad.png', '2_sad.png', '3_sad.png'];
const IMG_SMILE = ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'];

const defaultPhrases = [
    'oh i feel ittt',
    'i like this one!',
    'beep boop error 444',
    'turn it up!!',
    'jet is definetely onto something',
    'i feel like a robot',
    'okay i like that',
    'frequency rising...',
    'system online',
    'robot heart beating',
    '444 signal locked',
    'another beat begins ...',
    'tunes',
    '4 4 4 ',
    ' yeaaaaah',
    'wow',
    'omgg'
];

const rawScenes = [
    // --- ВЕРХНИЙ РЯД (0-7) ---
    {
        video: 'small-angry-guy.webm',
        colors: ['#5486EAff', 'rgb(44, 70, 157)', '#132275ff', '#000000ff', '#4A557Cff'],
        bgSpeed: 175,
        phrases: [
            'we are the robots',
            'ghost in the analog'
        ],
        clips: [
            {
                audio: 'kraftwerk 1.mp3',
                images: IMG_SAD,
                bgSpeed: 175
            },
            {
                audio: 'kraftwerk 2.mp3',
                images: IMG_SMILE,
                bgSpeed: 300
            },
            {
                audio: 'kraftwerk 3.mp3',
                images: IMG_SAD,
                bgSpeed: 130
            }
        ]
    },
    {
        colors: ['rgb(153, 134, 115)', 'rgb(190, 226, 253)', 'rgb(66, 25, 60)', 'rgb(56, 89, 122)', 'rgb(69, 58, 72)'],
        images: IMG_SMILE,
        video: 'robot_fun_clips.webm',
        bgSpeed: 160,
        imgSpeed: 200,
        phrases: ['channel 444 on air', 'funny little circuit'],
        clips: [
            { audio: 'robot 0.mp3' },
            {
                audio: 'tv robot 1.mp3',
                bgSpeed: 175
            },
            {
                audio: 'tv robot 2.mp3',
                bgSpeed: 95
            },
            {
                audio: 'tv robot 6.mp3',
                bgSpeed: 300
            },
            {
                audio: 'tv robot 7.mp3',
                bgSpeed: 100
            }
        ]
    },
    {
        colors: ['rgb(15, 148, 249)', 'rgb(0, 0, 49)', 'rgb(41, 55, 143)', '#031A8Dff'],
        video: 'plane_clips.webm',
        bgSpeed: 100,
        imgSpeed: 500,
        phrases: ['fasten your seatbelt'],
        clips: [
            {
                audio: 'plane clips.mp3',
                images: IMG_SAD,
                bgSpeed: 175
            },
            {
                audio: 'plane.mp3',
                images: IMG_SMILE,
                bgSpeed: 95
            },
            {
                audio: 'plane 1.mp3',
                images: IMG_SMILE,
                bgSpeed: 210
            },
            {
                audio: 'plane 6.mp3',
                images: IMG_SAD,
                bgSpeed: 210
            },
            {
                audio: 'plane 2.mp3',
                images: IMG_SAD,
                bgSpeed: 210
            },
            {
                audio: 'plane 7.mp3',
                images: IMG_SMILE,
                bgSpeed: 210
            }
        ]
    },
    {
        video : 'robot_evil_clips.webm',
        colors: ['rgb(147, 147, 147)', 'rgb(0, 0, 0)', 'rgb(48, 48, 48)'],
        images: IMG_SAD,
        bgSpeed: 300,
        imgSpeed: 130,
        phrases: ['not-a-virus.exe running', 'fear the synth'],
        clips: [
            {
                audio: 'evil robot 1.mp3',
                bgSpeed: 175
            },
            {
                audio: 'evil robot 2.mp3',
                bgSpeed: 95
            },
            {
                audio: 'evil robot 3.mp3',
                images: IMG_SMILE,
                bgSpeed: 210
            },
            {
                audio: 'evil robot 0.mp3',
                images: IMG_SMILE,
                bgSpeed: 210,
            },
            {
                audio: 'evil robot 4.mp3',
                images: IMG_SMILE,
                bgSpeed: 210,
            }
        ]
    },
    {
        colors: ['#010013ff', 'rgb(51, 5, 5)', '#1A031Bff', '#F16448ff'],
        video: 'red_clips.webm',
        images: IMG_SAD,
        bgSpeed: 120,
        imgSpeed: 250,
        phrases: ['vocoder talking back', 'synth bass hitting hard'],
        clips: [
            {
                audio: 'duft punk 0.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'duft punk 1.mp3',
                bgSpeed: 95,
            },
            {
                audio: 'duft punk 2.mp3',
                images: IMG_SMILE,
                bgSpeed: 150
            },
            {
                audio: 'duft punk 3.mp3',
                bgSpeed: 210,
            },
            {
                audio: 'duft punk 7.mp3',
                bgSpeed: 210
            },
            {
                audio: 'duft punk 6.mp3',
                images: IMG_SMILE,
                bgSpeed: 400
            },
            {
                audio: 'duft punk 8.mp3',
                images: IMG_SMILE,
                bgSpeed: 210,
            }
        ]
    },
    {
        colors: ['#AFA29Aff', '#FFE6CFff', '#FD379Bff', 'rgb(72, 84, 111)', '#FEDD4Fff'],
        video: 'robots_clips.webm',
        images: IMG_SMILE,
        bgSpeed: 180,
        imgSpeed: 135,
        phrases: ['whole crew of bots', 'bouncy little frames'],
        clips: [
            {
                audio: 'fu 0.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'fun anim 1.mp3',
                bgSpeed: 95,
            },
            {
                audio: 'fun anim 2.mp3',
                bgSpeed: 210
            }
        ]
    },
    {
        colors: ['#E41210ff', '#FFFEF5ff', '#322C43ff', '#DEB02Fff'],
        video: 'red_phone_clips.webm',
        images: IMG_SMILE,
        bgSpeed: 150,
        imgSpeed: 400,
        phrases: ['ring ring... answer me!', 'wrong number', 'line disconnected'],
        clips: [
            {
                audio: 'red phone 0.mp3',
                images: IMG_SAD,
                bgSpeed: 175,
            },
            {
                audio: 'red phone .mp3',
                bgSpeed: 95,
            },
            {
                audio: 'red phone 1.mp3',
                bgSpeed: 200,
            },
            {
                audio: 'redphone2.mp3',
                bgSpeed: 120,
            },
            {
                audio: 'red phone 3.mp3',
                bgSpeed: 400,
            },
        ]
    },
    {
        colors: ['rgb(186, 37, 39)', 'rgb(200, 217, 236)', '#162017ff', 'rgb(76, 195, 255)', '#FFFEFFff'],
        video: 'drinomino_clips.webm',
        images: IMG_SMILE,
        bgSpeed: 450,
        imgSpeed: 145,
        phrases: ['drinomino online', 'domino effect', 'falling blocks'],
        clips: [
            {
                audio: 'drinomino1.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'drinomino 2.mp3',
                bgSpeed: 400,
            },
            {
                audio: 'drinomino 3.mp3',
                bgSpeed: 220,
            },
            {
                audio: 'drinomino 4.mp3',
                bgSpeed: 160,
            },
            {
                audio: 'drinomino 5.mp3',
                images: IMG_SAD,
                bgSpeed: 500,
            }   
        ]
    },

    // --- НИЖНИЙ РЯД (8-15) ---
    {
        colors: ['#132275ff', '#000000ff'],
        video: 'no-visuals.webm',
        images: IMG_SAD,
        bgSpeed: 300,
        imgSpeed: 400,
        phrases: ['strange frequency', 'weirdest sound in the vault'],
        clips: [{ audio: 'strange clips.mp3' }

        ]
    },
    {
        colors: ['#edf4e4', '#c5ce99', '#4c5444', '#acb74d', '#291e21'],
        video: 'hbd.webm',
        images: IMG_SMILE,
        bgSpeed: 180,
        imgSpeed: 130,
        phrases: ['birthday glitch confetti'],
        clips: [
            {
                audio: 'hbd 1.mp3',
                bgSpeed: 300,
            },
            {
                audio: 'hbd 2.mp3',
                bgSpeed: 120,
           
            },
            {
                audio: 'hbd 3.mp3',
                bgSpeed: 300,
            },]
    },
    {
        colors: ['#8c8b94', '#1c1821', '#393a46', '#5a5d61', '#737475', '#595464'],
        video: 'gears.webm',
        images: IMG_SAD,
        bgSpeed: 180,
        imgSpeed: 240,
        phrases: ['heavy iron turning', 'sparks between cogs', 'unstoppable gears'],
        clips: [
            {
                audio: 'gears 1.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'gears 2.mp3',
                images: IMG_SMILE,
                bgSpeed: 300,
            },
            {
                audio: 'gears 3.mp3',
                bgSpeed: 110,
            },
            {
                audio: 'gears 4.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'gears 5.mp3',
                images: IMG_SAD,
                bgSpeed: 400,
            },
            {
                audio: 'gears 6.mp3',
                images: IMG_SMILE,
                bgSpeed: 250,
            },
            
        ]
    },
    {
        colors: ['#6e7be3', '#95d6b8', '#c35a6e', '#cccfd6', '#55587c'],
        video: 'cn.webm',
        images: IMG_SMILE,
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [
            {
                audio: 'cn 1.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'cn 2.mp3',
                bgSpeed: 300,
            },
            {
                audio: 'cn 3.mp3',
                images: IMG_SAD,
                bgSpeed: 110,
            },
            {
                audio: 'cn 4.mp3',
                bgSpeed: 150,
            }
            
        ]
    },
    {
        colors: ['#1a1415', '#e2ac7d', '#634233', '#86665d', '#af8d84'],
        video: 'new robot.webm',
        images: IMG_SMILE,
        bgSpeed: 180,
        imgSpeed: 330,
        clips: [
            {
                audio: 'new robot 2.mp3',
                bgSpeed: 140,
            },
            {
                audio: 'new robot 3.mp3',
                bgSpeed: 175,
            }
            
        ]
    },
    {
        colors: ['#272830', '#879198', '#879198', '#a4b8a6', '#616d64'],
        video: 'crazy old clips.webm',
        images: IMG_SMILE,
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [
            {
                audio: 'crazt old 8.mp3',
                images: IMG_SAD,
                bgSpeed: 175,
            },
            {
                audio: 'crazy old 4.mp3',
                bgSpeed: 300,
            },
            {
                audio: 'crazy old 5.mp3',
                bgSpeed: 400,
            },
            {
                audio: 'crazy old 6.mp3',
                images: IMG_SAD,
                bgSpeed: 220,
            },
            {
                audio: 'crazy old beats.mp3',
                bgSpeed: 130,
            },
            {
                audio: 'old crazy 1.mp3',
                images: IMG_SAD,
                bgSpeed: 250,
            }
            
        ]
    },
    {
        colors: ['#39547c', '#79737d','#2d7f74', '#cdd2d1','#313547'],
        video: 'commercial.webm',
        images: IMG_SMILE,
        bgSpeed: 180,
        imgSpeed: 90,
        clips: [
            {
                audio: 'commercial 0.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'commercial 1.mp3',
                bgSpeed: 300,
            },
            {
                audio: 'commercial 3.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'commercial 4.mp3',
                bgSpeed: 400,
            },
            {
                audio: 'commercial 5.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'commercial 6.mp3',
                bgSpeed: 600,
            },
            {
                audio: 'commercial 7.mp3',
                images: IMG_SAD,
                bgSpeed: 90,
            },
            {
                audio: 'commercial 8.mp3',
                bgSpeed: 250,
            }
            
        ]
    },
    {
        colors: ['#fcff52b9', '#212076', '#52217c','#ab73ca'],
        video: 'life_is_flashing.webm',
        images: IMG_SMILE,
        bgSpeed: 180,
        imgSpeed: 220,
        clips: [
            {
                audio: 'life if flashing 1.mp3',
                bgSpeed: 175,
            },
            {
                audio: 'life if flashing 2.mp3',
                bgSpeed: 100,
            },
            {
                audio: 'life if flashing 3.mp3',
                images: IMG_SAD,
                bgSpeed: 400,
            },
            {
                audio: 'life if flashing 4.mp3',
                bgSpeed: 220,
            }
        ]
    }
];

const scenes = rawScenes.map(scene => {
    const baseColors = scene.colors || ['#191970', '#000000'];
    const baseImages = (scene.images || ['1_sad.png']).map(img => ASSETS_PATH + img);
    const baseBgSpeed = scene.bgSpeed || 175;
    const baseImgSpeed = scene.imgSpeed || 135;
    const baseVideo = scene.video;
    const basePhrases = Array.isArray(scene.phrases) && scene.phrases.length > 0
        ? scene.phrases
        : defaultPhrases;

    const rawClips = Array.isArray(scene.clips) && scene.clips.length > 0
        ? scene.clips
        : [{ audio: scene.audio, video: scene.video }];

    const clips = rawClips.map(clip => ({
        audioSrc: clip.audio ? ASSETS_PATH + clip.audio : null,
        audio: null,
        video: ASSETS_PATH + (clip.video || baseVideo),
        colors: clip.colors || baseColors,
        images: clip.images ? clip.images.map(img => ASSETS_PATH + img) : baseImages,
        bgSpeed: clip.bgSpeed || baseBgSpeed,
        imgSpeed: baseImgSpeed,
        phrases: Array.isArray(clip.phrases) && clip.phrases.length > 0
            ? clip.phrases
            : basePhrases
    }));

    return { clips, loaded: false };
});

const defaultBgColor = '#191970';
const WELCOME_TEXT = 'choose clips !';
const LOADING_TEXT = 'wait till im ready ...';

let selectedIndex = 0;
let isPlaying = false;
let isLoadingCollection = false;
let currentClipIdx = 0;
let activeAudio = null;
let stopRequested = false;
let switchClipRequested = false;
let switchCollectionRequested = false;
let isLooping = false;
let repeatCurrentClip = false;
let currentVolume = 0.8;
let lastNonZeroVolume = 0.8;
let isFlashing = true;
let codeMode = false;
let codeFlashInterval = null;
let codeLadnoTimer = null;
let codeAudio = null;
let codeTextEl = null;
let isCodeMode = false;

const tabItems = document.querySelectorAll('.tab-item');

const phraseBoardEl = document.createElement('div');
phraseBoardEl.classList.add('phrase-board');

const phraseBoardImg = document.createElement('img');
phraseBoardImg.classList.add('phrase-board__bg');
phraseBoardImg.src = PHRASE_BOARD_SRC;
phraseBoardImg.alt = '';

const phraseTextEl = document.createElement('div');
phraseTextEl.classList.add('phrase-board__text', 'mountains-of-christmas-regular');
phraseTextEl.textContent = WELCOME_TEXT;

phraseBoardEl.append(phraseBoardImg, phraseTextEl);
document.body.append(phraseBoardEl);

function setBoardText(text, { visible = true } = {}) {
    if (!visible || !text) {
        phraseBoardEl.classList.add('phrase-board--hidden');
        return;
    }
    phraseTextEl.textContent = text;
    phraseBoardEl.classList.remove('phrase-board--hidden');
}

function setPromptState(mode) {
    if (mode === 'loading') {
        setBoardText(LOADING_TEXT, { visible: true });
        return;
    }
    if (mode === 'welcome') {
        setBoardText(WELCOME_TEXT, { visible: true });
        return;
    }
    setBoardText('', { visible: false });
}

function waitForMediaReady(mediaEl) {
    return new Promise((resolve) => {
        if (!mediaEl || !mediaEl.src) {
            resolve();
            return;
        }
        if (mediaEl.readyState >= 3) {
            resolve();
            return;
        }
        const done = () => {
            mediaEl.removeEventListener('canplaythrough', done);
            mediaEl.removeEventListener('canplay', done);
            mediaEl.removeEventListener('error', done);
            resolve();
        };
        mediaEl.addEventListener('canplaythrough', done, { once: true });
        mediaEl.addEventListener('canplay', done, { once: true });
        mediaEl.addEventListener('error', done, { once: true });
        mediaEl.load();
    });
}

function preloadImage(src) {
    return new Promise((resolve) => {
        if (!src) {
            resolve();
            return;
        }
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
    });
}

preloadImage(PHRASE_BOARD_SRC);

function preloadAllAudio() {
    scenes.forEach(scene => {
        scene.clips.forEach(clip => {
            if (!clip.audio && clip.audioSrc) {
                const audioEl = new Audio();
                audioEl.preload = 'auto';
                audioEl.src = clip.audioSrc;
                clip.audio = audioEl;
            }
        });
    });
}
preloadAllAudio();

async function ensureCollectionLoaded(sceneIndex) {
    const collection = scenes[sceneIndex];
    if (!collection || collection.loaded) return;

    isLoadingCollection = true;
    if (!isPlaying) {
        setPromptState('loading');
    }

    const preloadTasks = [preloadImage(PHRASE_BOARD_SRC)];

    collection.clips.forEach(clip => {
        if (Array.isArray(clip.images)) {
            clip.images.forEach(imgSrc => preloadTasks.push(preloadImage(imgSrc)));
        }
    });

    await Promise.all(preloadTasks);

    collection.loaded = true;
    isLoadingCollection = false;

    if (!isPlaying) {
        setPromptState('welcome');
    }
}

const sceneImage = document.createElement('img');
sceneImage.classList.add('scene-image');

const sceneVideo = document.createElement('video');
sceneVideo.classList.add('scene-video');
sceneVideo.loop = true;
sceneVideo.muted = true;
sceneVideo.playsInline = true;

const sceneVideo2 = document.createElement('video');
sceneVideo2.classList.add('scene-video');
sceneVideo2.loop = true;
sceneVideo2.muted = true;
sceneVideo2.playsInline = true;
sceneVideo2.style.left = '85%';

const equalizer = document.createElement('div');
equalizer.classList.add('equalizer');
for (let k = 0; k < 12; k++) {
    equalizer.appendChild(document.createElement('span'));
}

// Постоянная панель управления плеером
const clipControls = document.createElement('div');
clipControls.className = 'clip-controls';

const prevBtn = document.createElement('button');
prevBtn.type = 'button';
prevBtn.className = 'clip-btn';
prevBtn.textContent = '◀';
prevBtn.title = 'previous';

const clipCounter = document.createElement('span');
clipCounter.className = 'clip-counter';

const nextBtn = document.createElement('button');
nextBtn.type = 'button';
nextBtn.className = 'clip-btn';
nextBtn.textContent = '▶';
nextBtn.title = 'next';

const stopBtn = document.createElement('button');
stopBtn.type = 'button';
stopBtn.className = 'clip-btn';
stopBtn.textContent = '■';
stopBtn.title = 'pause';

const repeatClipBtn = document.createElement('button');
repeatClipBtn.type = 'button';
repeatClipBtn.className = 'clip-btn';
repeatClipBtn.textContent = '🔂 1x';
repeatClipBtn.title = 'repeat beat';

const loopBtn = document.createElement('button');
loopBtn.type = 'button';
loopBtn.className = 'clip-btn';
loopBtn.textContent = '🔁 off';
loopBtn.title = 'loop clips';

const flashBtn = document.createElement('button');
flashBtn.type = 'button';
flashBtn.className = 'clip-btn';
flashBtn.textContent = 'flash on';
flashBtn.title = 'flash bg';

const muteBtn = document.createElement('button');
muteBtn.type = 'button';
muteBtn.className = 'clip-btn';
muteBtn.textContent = '🔊';
muteBtn.title = 'mute unmute';

const volumeSlider = document.createElement('input');
volumeSlider.type = 'range';
volumeSlider.className = 'volume-slider';
volumeSlider.min = '0';
volumeSlider.max = '1';
volumeSlider.step = '0.01';
volumeSlider.value = String(currentVolume);
volumeSlider.title = 'volume';

const volumeLabel = document.createElement('span');
volumeLabel.className = 'volume-label';
volumeLabel.textContent = `${Math.round(currentVolume * 100)}%`;

function updateLoopButton() {
    loopBtn.textContent = isLooping ? '🔁 loop' : '🔁 off';
    loopBtn.classList.toggle('clip-btn--active', isLooping);
}

function updateFlashButton() {
    flashBtn.textContent = isFlashing ? 'flash on' : 'flash off';
    flashBtn.classList.toggle('clip-btn--active', isFlashing);
}

function updateRepeatButtons() {
    repeatClipBtn.textContent = repeatCurrentClip ? '🔂 on' : '🔂 off';
    repeatClipBtn.classList.toggle('clip-btn--active', repeatCurrentClip);
    updateLoopButton();
}

function updateCounterDisplay(totalClips) {
    if (totalClips <= 0) {
        clipCounter.textContent = '0 / 0';
        return;
    }
    clipCounter.textContent = isPlaying
        ? `${currentClipIdx + 1} / ${totalClips}`
        : `— / ${totalClips}`;
}

function getCurrentCollectionClips() {
    return (scenes[selectedIndex] || scenes[0])?.clips || [];
}

if (tabItems.length > 0) {
    tabItems[0].classList.add('active');
}
updateCounterDisplay(getCurrentCollectionClips().length);
updateRepeatButtons();

function stopCollection() {
    if (!isPlaying && !codeMode) return;
    stopRequested = true;
    switchCollectionRequested = false;
    codeMode = false;
    if (codeFlashInterval) {
        clearInterval(codeFlashInterval);
        codeFlashInterval = null;
    }
    if (codeLadnoTimer) {
        clearTimeout(codeLadnoTimer);
        codeLadnoTimer = null;
    }
        const ladnoEl = document.querySelector('#code-ladno');
        if (ladnoEl) ladnoEl.remove();
        const codeTextEl = document.querySelector('#code-text');
        if (codeTextEl) codeTextEl.remove();
        document.body.style.backgroundColor = defaultBgColor;
    sceneImage.remove();
    if (activeAudio) {
        activeAudio.pause();
        activeAudio = null;
    }
    const banner = document.querySelector('.image');
    if (banner) banner.style.display = '';
    setPromptState('welcome');
}

async function selectTab(index, { autoPlay = false } = {}) {
    if (index < 0 || index >= tabItems.length) return;

    tabItems.forEach(el => el.classList.remove('active'));
    tabItems[index].classList.add('active');

    const isSameScene = index === selectedIndex;
    selectedIndex = index;

    if (!isPlaying) {
        currentClipIdx = 0;
        updateCounterDisplay(getCurrentCollectionClips().length);
        await ensureCollectionLoaded(selectedIndex);
        if (autoPlay && !isPlaying) {
            startCollection(0);
        }
        return;
    }

    if (!isSameScene) {
        currentClipIdx = 0;
        switchCollectionRequested = true;
        switchClipRequested = true;
        if (activeAudio) {
            activeAudio.pause();
        }
    }
}

tabItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        selectTab(index, { autoPlay: true });
    });
});

function setVolume(newVolume) {
    currentVolume = Math.max(0, Math.min(1, Number(newVolume)));
    if (currentVolume > 0) {
        lastNonZeroVolume = currentVolume;
    }

    volumeSlider.value = String(currentVolume);
    volumeLabel.textContent = `${Math.round(currentVolume * 100)}%`;
    muteBtn.textContent = currentVolume === 0 ? '🔇' : '🔊';

    if (activeAudio) {
        activeAudio.volume = currentVolume;
    }
}

volumeSlider.addEventListener('input', (e) => {
    setVolume(e.target.value);
});

muteBtn.addEventListener('click', () => {
    if (currentVolume > 0) {
        setVolume(0);
    } else {
        setVolume(lastNonZeroVolume || 0.8);
    }
});

repeatClipBtn.addEventListener('click', () => {
    repeatCurrentClip = !repeatCurrentClip;
    updateRepeatButtons();
});

loopBtn.addEventListener('click', () => {
    isLooping = !isLooping;
    updateRepeatButtons();
});

flashBtn.addEventListener('click', () => {
    isFlashing = !isFlashing;
    updateFlashButton();
});

function goToClip(targetIdx, totalClips) {
    if (totalClips <= 0) return;

    if (!isPlaying) {
        currentClipIdx = (targetIdx + totalClips) % totalClips;
        startCollection(currentClipIdx);
        return;
    }

    currentClipIdx = (targetIdx + totalClips) % totalClips;
    switchClipRequested = true;
    if (activeAudio) {
        activeAudio.pause();
    }
}

prevBtn.addEventListener('click', () => {
    const clips = getCurrentCollectionClips();
    goToClip(currentClipIdx - 1, clips.length);
});

nextBtn.addEventListener('click', () => {
    const clips = getCurrentCollectionClips();
    if (!isPlaying) {
        startCollection(currentClipIdx);
        return;
    }
    goToClip(currentClipIdx + 1, clips.length);
});

stopBtn.addEventListener('click', stopCollection);

document.addEventListener('keydown', (e) => {
    const clips = getCurrentCollectionClips();
    if (e.key === 'ArrowRight') {
        goToClip(currentClipIdx + 1, clips.length);
    } else if (e.key === 'ArrowLeft') {
        goToClip(currentClipIdx - 1, clips.length);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setVolume(currentVolume + 0.05);
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setVolume(currentVolume - 0.05);
    } else if (e.key === 'Escape' && isPlaying) {
        stopCollection();
    }
});

function pickRandomPhrase(phrases) {
    const allPhrases = [...defaultPhrases, ...(Array.isArray(phrases) ? phrases : [])];
    if (allPhrases.length === 0) return '';
    const randomIndex = Math.floor(Math.random() * allPhrases.length);
    return allPhrases[randomIndex];
}

async function playSingleClip(clip, index, total) {
    clipCounter.textContent = `${index + 1} / ${total}`;
    switchClipRequested = false;

    const chosenPhrase = pickRandomPhrase(clip.phrases);

    const currentMusic = clip.audio;
    activeAudio = currentMusic;
    currentMusic.currentTime = 0;
    currentMusic.volume = currentVolume;

    sceneVideo.src = clip.video;
    sceneVideo.style.left = '15%';
    sceneVideo.currentTime = 0;

    sceneVideo2.src = clip.video;
    sceneVideo2.style.left = '85%';
    sceneVideo2.currentTime = 0;

    const currentImages = clip.images;
    let imgIndex = 0;
    sceneImage.src = currentImages[0];

    await Promise.all([
        waitForMediaReady(currentMusic),
        waitForMediaReady(sceneVideo),
        waitForMediaReady(sceneVideo2),
        preloadImage(currentImages[0]),
        preloadImage(PHRASE_BOARD_SRC),
    ]);

    if (stopRequested || switchClipRequested || switchCollectionRequested) {
        return;
    }

    setBoardText(chosenPhrase, { visible: Boolean(chosenPhrase) });

    try {
        await currentMusic.play();
    } catch (err) {
        console.error('Не удалось включить звук клипа:', err);
        return;
    }

    await sceneVideo.play().catch(() => {});
    await sceneVideo2.play().catch(() => {});

    const loopVideo = (v) => {
        v.onended = () => {
            v.currentTime = 0;
            v.play().catch(() => {});
        };
    };
    loopVideo(sceneVideo);
    loopVideo(sceneVideo2);

    let lastImgTime = 0;
    const imgInterval = clip.imgSpeed / 1000;
    const imageLoop = async () => {
        while (!currentMusic.ended && !currentMusic.paused && !stopRequested && !switchClipRequested) {
            if (currentMusic.currentTime - lastImgTime >= imgInterval) {
                imgIndex = (imgIndex + 1) % currentImages.length;
                sceneImage.src = currentImages[imgIndex];
                lastImgTime = currentMusic.currentTime;
            }
            await sleep(50);
        }
    };
    imageLoop();

    const currentColors = clip.colors;
    let colorIndex = 0;
    while (!currentMusic.ended && !currentMusic.paused && !stopRequested && !switchClipRequested) {
        if (isFlashing) {
            document.body.style.backgroundColor = currentColors[colorIndex];
            colorIndex = (colorIndex + 1) % currentColors.length;
        } else {
            document.body.style.backgroundColor = defaultBgColor;
        }
        await sleep(clip.bgSpeed);
    }

    currentMusic.pause();
    if (activeAudio === currentMusic) {
        activeAudio = null;
    }
}

async function startCollection(startIdx = 0) {
    if (isPlaying) return;
    if (codeMode) {
        codeMode = false;
        if (codeFlashInterval) {
            clearInterval(codeFlashInterval);
            codeFlashInterval = null;
        }
        if (codeLadnoTimer) {
            clearTimeout(codeLadnoTimer);
            codeLadnoTimer = null;
        }
        const ladnoEl = document.querySelector('#code-ladno');
        if (ladnoEl) ladnoEl.remove();
        document.body.style.backgroundColor = defaultBgColor;
        sceneImage.remove();
        const textEl = document.querySelector('#code-text');
        if (textEl) textEl.remove();
        if (activeAudio) {
            activeAudio.pause();
            activeAudio = null;
        }
        const banner = document.querySelector('.image');
        if (banner) banner.style.display = '';
    }

    isPlaying = true;
    stopRequested = false;
    switchClipRequested = false;
    switchCollectionRequested = false;
    setPromptState('loading');
    document.body.append(sceneVideo, sceneVideo2, sceneImage);
    const banner = document.querySelector('.image');
    if (banner) banner.style.display = 'none';

    while (!stopRequested) {
        if (!scenes[selectedIndex]?.loaded) {
            setPromptState('loading');
            await ensureCollectionLoaded(selectedIndex);
        }

        const clips = getCurrentCollectionClips();
        if (clips.length === 0) break;

        const activeTabMedia = tabItems[selectedIndex]?.querySelector('.tab-media');
        if (activeTabMedia) {
            activeTabMedia.append(equalizer);
        } else {
            document.body.append(equalizer);
        }

        currentClipIdx = ((currentClipIdx % clips.length) + clips.length) % clips.length;
        if (startIdx !== null) {
            currentClipIdx = ((startIdx % clips.length) + clips.length) % clips.length;
            startIdx = null;
        }

        while (!stopRequested && !switchCollectionRequested) {
            const idxBeforePlay = currentClipIdx;
            await playSingleClip(clips[idxBeforePlay], idxBeforePlay, clips.length);

            if (stopRequested || switchCollectionRequested) break;

            if (!switchClipRequested) {
                if (repeatCurrentClip) {
                    currentClipIdx = idxBeforePlay;
                } else {
                    const nextIdx = idxBeforePlay + 1;
                    if (nextIdx >= clips.length) {
                        if (isLooping) {
                            currentClipIdx = 0;
                        } else {
                            stopRequested = true;
                            break;
                        }
                    } else {
                        currentClipIdx = nextIdx;
                    }
                }
            }
        }

        if (switchCollectionRequested && !stopRequested) {
            switchCollectionRequested = false;
            switchClipRequested = false;
            currentClipIdx = 0;
            setPromptState('loading');
            continue;
        }

        break;
    }

    document.body.style.backgroundColor = defaultBgColor;
    sceneVideo.pause();
    sceneVideo.removeAttribute('src');
    sceneVideo.load();
    sceneVideo.remove();

    sceneVideo2.pause();
    sceneVideo2.removeAttribute('src');
    sceneVideo2.load();
    sceneVideo2.remove();

    sceneImage.remove();
    equalizer.remove();

    isPlaying = false;
    const bannerEl = document.querySelector('.image');
    if (bannerEl) bannerEl.style.display = '';
    stopRequested = false;
    switchClipRequested = false;
    switchCollectionRequested = false;
    currentClipIdx = 0;

    setPromptState(isLoadingCollection ? 'loading' : 'welcome');
    updateCounterDisplay(getCurrentCollectionClips().length);
}

clipControls.append(prevBtn, clipCounter, nextBtn, stopBtn, repeatClipBtn, loopBtn, flashBtn, muteBtn, volumeSlider, volumeLabel);
document.body.append(clipControls);

const image = document.querySelector('.image');
if (image) {
    image.addEventListener('click', openCodeInput);
}

document.querySelectorAll('img').forEach(img => {
    const currentSrc = img.getAttribute('src');
    if (currentSrc && !currentSrc.startsWith(ASSETS_PATH) && !currentSrc.startsWith('http') && !currentSrc.startsWith('data:')) {
        img.src = ASSETS_PATH + currentSrc;
    }
});

function openCodeInput() {
    const input = document.createElement('input');
    input.type = 'text';
        input.placeholder = 'type secret code';
    input.style.position = 'fixed';
    input.style.top = '50%';
    input.style.left = '50%';
    input.style.transform = 'translate(-50%, -50%)';
    input.style.padding = '0.75rem 1rem';
    input.style.fontSize = '2rem';
    input.style.fontFamily = '"Henny Penny", system-ui';
    input.style.backgroundColor = 'rgba(25, 25, 112, 0.95)';
    input.style.color = '#ffffff';
    input.style.border = '0.15rem solid #ffffff';
    input.style.borderRadius = '0.65rem';
    input.style.zIndex = '9999';
    input.style.textAlign = 'center';
    input.style.outline = 'none';
    document.body.append(input);
    input.focus();

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.style.position = 'fixed';
    closeBtn.style.top = '45%';
    closeBtn.style.left = 'calc(50% + 8rem)';
    closeBtn.style.background = 'transparent';
    closeBtn.style.border = 'none';
    closeBtn.style.color = '#ffffff';
    closeBtn.style.fontSize = '2rem';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.zIndex = '10000';
    closeBtn.style.padding = '0';
    closeBtn.style.lineHeight = '1';
    document.body.append(closeBtn);

    const closeInput = () => {
        input.remove();
        closeBtn.remove();
        window.removeEventListener('keydown', onKey);
    };

    closeBtn.addEventListener('click', closeInput);

    const flashCodes = {
        lnly: { img: 'lnly.jpg', colors: ['#bc2c14', '#161314', '#652118'], text: 'ohh noo!' },
        xeto: { img: 'xeto.jpg', colors: ['#16120c', '#8f7f5f', '#463523', '#423e3e'], audio: 'xeto.mp3' },
        '444jet': { img: '444jet.jpg', colors: ['#f5b62c', '#600bb9', '#e3244e', '#4f4c46', '#110517'], text: ' 4 4 4 ', audio: '444jet.mp3' }
    };

    const invalidCode = { img: 'mask.jpg', colors: ['#dfdedf', '#111216', '#878585', '#dfdedf'] };

    const endCodeMode = () => {
        codeMode = false;
        if (codeFlashInterval) {
            clearInterval(codeFlashInterval);
            codeFlashInterval = null;
        }
        if (codeLadnoTimer) {
            clearTimeout(codeLadnoTimer);
            codeLadnoTimer = null;
        }
        const ladnoEl = document.querySelector('#code-ladno');
        if (ladnoEl) ladnoEl.remove();
        document.body.style.backgroundColor = defaultBgColor;
        sceneImage.remove();
        input.remove();
        closeBtn.remove();
        window.removeEventListener('keydown', onKey);
        if (activeAudio) {
            activeAudio.pause();
            activeAudio = null;
        }
        setPromptState('welcome');
    };

    const onKey = (e) => {
        if (e.key !== 'Enter') return;
        const code = input.value.trim().toLowerCase();
        const entry = flashCodes[code] || invalidCode;
        const isValid = !!flashCodes[code];
        setBoardText(isValid ? 'u found this !' : 'lolll', { visible: true });
        input.remove();
        closeBtn.remove();
        window.removeEventListener('keydown', onKey);

        sceneImage.src = ASSETS_PATH + entry.img;
        sceneImage.style.position = 'fixed';
        sceneImage.style.top = '50%';
        sceneImage.style.left = '50%';
        sceneImage.style.transform = 'translate(-50%, -50%)';
        sceneImage.style.width = '20rem';
        sceneImage.style.zIndex = '10000';
        document.body.append(sceneImage);

        if (entry.text) {
            const codeTextEl = document.createElement('div');
            codeTextEl.id = 'code-text';
            codeTextEl.textContent = entry.text;
            codeTextEl.style.position = 'fixed';
            codeTextEl.style.top = '50%';
            codeTextEl.style.left = '50%';
            codeTextEl.style.transform = 'translate(-50%, -50%)';
            codeTextEl.style.color = '#ffffff';
            codeTextEl.style.fontSize = '2.5rem';
            codeTextEl.style.fontFamily = '"Henny Penny", system-ui';
            codeTextEl.style.textAlign = 'center';
            codeTextEl.style.zIndex = '10001';
            codeTextEl.style.textShadow = '0 0.1rem 0.35rem rgba(0, 0, 0, 0.9)';
            document.body.append(codeTextEl);

            setTimeout(() => {
                codeTextEl.remove();
            }, 2000);
        }

        codeMode = true;
        let ci = 0;
        codeFlashInterval = setInterval(() => {
            document.body.style.backgroundColor = entry.colors[ci];
            ci = (ci + 1) % entry.colors.length;
        }, 150);

        if (entry.audio) {
            activeAudio = new Audio(ASSETS_PATH + entry.audio);
            activeAudio.volume = currentVolume;
            activeAudio.play().catch(() => {});
            activeAudio.addEventListener('ended', endCodeMode, { once: true });

            if (code === 'xeto') {
                codeLadnoTimer = setTimeout(() => {
                    const ladnoText = document.createElement('div');
                    ladnoText.id = 'code-ladno';
                    ladnoText.textContent = 'ladno !';
                    ladnoText.style.position = 'fixed';
                    ladnoText.style.top = '50%';
                    ladnoText.style.left = '50%';
                    ladnoText.style.transform = 'translate(-50%, -50%)';
                    ladnoText.style.color = '#ffffff';
                    ladnoText.style.fontSize = '2.5rem';
                    ladnoText.style.fontFamily = '"Henny Penny", system-ui';
                    ladnoText.style.textAlign = 'center';
                    ladnoText.style.zIndex = '10002';
                    ladnoText.style.textShadow = '0 0.1rem 0.35rem rgba(0, 0, 0, 0.9)';
                    document.body.append(ladnoText);

                    let blinkCi = 0;
                    const blinkIv = setInterval(() => {
                        ladnoText.style.visibility = blinkCi % 2 === 0 ? 'visible' : 'hidden';
                        blinkCi++;
                    }, 100);

                    setTimeout(() => {
                        clearInterval(blinkIv);
                        ladnoText.remove();
                    }, 3000);
                }, 16000);
            }
        } else {
            setTimeout(endCodeMode, 2000);
        }
    };

    window.addEventListener('keydown', onKey);
}

const aboutBtn = document.getElementById('about-btn');
const aboutModal = document.createElement('div');
aboutModal.className = 'about-modal about-modal--hidden';

const aboutClose = document.createElement('button');
aboutClose.className = 'about-close';
aboutClose.textContent = '✕';
aboutClose.title = 'close';

const aboutContent = document.createElement('div');
aboutContent.style.display = 'flex';
aboutContent.style.flexDirection = 'column';
aboutContent.style.gap = '1rem';

    const aboutCreator = document.createElement('div');
    aboutCreator.textContent = 'creator: lnly';

    const aboutThanks = document.createElement('div');
    aboutThanks.textContent = 'thanks to 444jet and xeto';

    const aboutContact = document.createElement('div');
    aboutContact.textContent = 'if u have clips beats or other stuff contact me d96646620@gmail.com';

    const aboutLinks = document.createElement('div');
    aboutLinks.style.display = 'flex';
    aboutLinks.style.flexDirection = 'column';
    aboutLinks.style.gap = '0.5rem';

    const makeLink = (label, url) => {
        const a = document.createElement('div');
        a.className = 'about-link';
        a.textContent = label + ': ' + url;
        a.style.cursor = 'pointer';
        a.addEventListener('click', () => {
            window.open('https://' + url, '_blank');
        });
        return a;
    };

    aboutLinks.append(makeLink('lnly', 'instagram.com/lnly2'));
    aboutLinks.append(makeLink('xeto', 'instagram.com/xeto4u'));
    aboutLinks.append(makeLink('444jet', 'instagram.com/444.jet'));

    aboutContent.append(aboutCreator, aboutThanks, aboutContact, aboutLinks);
aboutModal.append(aboutClose, aboutContent);
document.body.append(aboutModal);

const toggleAbout = () => {
    aboutModal.classList.toggle('about-modal--hidden');
};

if (aboutBtn) {
    aboutBtn.style.cursor = 'pointer';
    aboutBtn.addEventListener('click', toggleAbout);
}

aboutClose.addEventListener('click', toggleAbout);

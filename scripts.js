const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const ASSETS_PATH = 'assets/';
const PHRASE_BOARD_SRC = `${ASSETS_PATH}phrase board.jpg`;

const defaultPhrases = [
    'oh i feel ittt',
    'i like this one!',
    'beep boop error 444',
    'turn it up!!',
    'jet is definetely onto something',
    'i feel like a robot',
    'okay i like that',
    'frequency rising...'
];

const rawScenes = [
    // --- ВЕРХНИЙ РЯД (0-7) ---
    {
        video: 'small-angry-guy.webm',
        colors: ['#5486EAff', 'rgb(44, 70, 157)', '#132275ff', '#000000ff', '#4A557Cff'],
        bgSpeed: 175,
        imgSpeed: 135,
        phrases: [
            'we are the robots',
            'too much voltage!',
            'circuit overload!',
            'memory corrupted'
        ],
        clips: [
            {
                audio: 'kraftwerk 1.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175
            },
            {
                audio: 'kraftwerk 2.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95
            },
            {
                audio: 'kraftwerk 3.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            }
        ]
    },
    {
        colors: ['rgb(153, 134, 115)', 'rgb(190, 226, 253)', 'rgb(66, 25, 60)', 'rgb(56, 89, 122)', 'rgb(69, 58, 72)'],
        video: 'robot_fun_clips.webm',
        bgSpeed: 160,
        imgSpeed: 200,
        phrases: ['channel 444 on air', 'no signal', 'static noise forever'],
        clips: [
            { audio: 'robot_fun_clips.wav' },
            {
                audio: 'tv robot 1.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175
            },
            {
                audio: 'tv robot 2.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95
            },
            {
                audio: 'tv robot 6.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            },
            {
                audio: 'tv robot 7.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            }
        ]
    },
    {
        colors: ['rgb(15, 148, 249)', 'rgb(0, 0, 49)', 'rgb(41, 55, 143)', '#031A8Dff'],
        video: 'plane_clips.webm',
        bgSpeed: 100,
        imgSpeed: 500,
        phrases: ['fasten your seatbelt', 'flying into the void', 'altitude critical'],
        clips: [
            {
                audio: 'plane_clips.wav',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175
            },
            {
                audio: 'plane.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95
            },
            {
                audio: 'plane 1.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            },
            {
                audio: 'plane 6.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            },
            {
                audio: 'plane 2.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            },
            {
                audio: 'plane 7.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            }
        ]
    },
    {
        video : 'robot_evil_clips.webm',
        colors: ['rgb(147, 147, 147)', 'rgb(0, 0, 0)', 'rgb(48, 48, 48)'],
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 300,
        imgSpeed: 130,
        phrases: ['evil protocol initiated', 'humans are obsolete', '01000101 01010110 01001001 01001100'],
        clips: [
            {
                audio: 'evil robot 1.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'evil robot 2.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            },
            {
                audio: 'evil robot 3.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            },
            {
                audio: 'robot_evil_clips.wav',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210,
            }
        ]
    },
    {
        colors: ['#010013ff', 'rgb(51, 5, 5)', '#1A031Bff', '#F16448ff'],
        video: 'red_clips.webm',
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 120,
        imgSpeed: 460,
        phrases: ['around the world...', 'helmet secured', 'harder better faster'],
        clips: [
            {
                audio: 'red_clips_music.wav',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'duft punk 1',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            },
            {
                audio: 'duft punk 2.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            },
            {
                audio: 'duft punk 3.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210,
            },
            {
                audio: 'duft punk 7.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            },
            {
                audio: 'duft punk 5.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210,
            }
        ]
    },
    {
        colors: ['#AFA29Aff', '#FFE6CFff', '#FD379Bff', 'rgb(72, 84, 111)', '#FEDD4Fff'],
        video: 'robots_clips.webm',
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 300,
        imgSpeed: 135,
        phrases: ['rendering frames...', '24 fps of chaos', 'animation loop'],
        clips: [
            {
                audio: 'robots_clips.wav',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'fun anim 1',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            },
            {
                audio: 'fun anim 2.mp3',
                images: ['2_sad.png', '1_smile-inverted.png', '3_sad.png', '3_smile-inverted.png'],
                bgSpeed: 210
            }
        ]
    },
    {
        colors: ['#E41210ff', '#FFFEF5ff', '#322C43ff', '#DEB02Fff'],
        video: 'red_phone_clips.webm',
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 150,
        imgSpeed: 400,
        phrases: ['ring ring... answer me!', 'wrong number', 'line disconnected'],
        clips: [
            {
                audio: 'red_phone_clips.wav',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'red phone .mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            },
            {
                audio: 'red phone 1.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            },
            {
                audio: 'redphone2.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            },
            {
                audio: 'red phone 3.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            },
        ]
    },
    {
        colors: ['rgb(186, 37, 39)', 'rgb(200, 217, 236)', '#162017ff', 'rgb(76, 195, 255)', '#FFFEFFff'],
        video: 'drinomino_clips.webm',
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 450,
        imgSpeed: 145,
        phrases: ['drinomino online', 'domino effect', 'falling blocks'],
        clips: [
            {
                audio: 'drinomino_clips.wav',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'drinomino 2.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
            }
        ]
    },

    // --- НИЖНИЙ РЯД (8-15) ---
    {
        colors: ['#5486EAff', '#132275ff', '#000000ff'],
        video: 'no-visuals.webm',
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [{ audio: 'strange clips.mp3' }

        ]
    },
    {
        colors: ['#FD379Bff', '#FFE6CFff', '#000000ff'],
        video: 'no-visuals.webm',
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [
            {
                audio: 'hbd 1.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'hbd 2.mp3',
                images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
                bgSpeed: 95,
           
            },
            {
                audio: 'hbd 3.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },]
    },
    {
        colors: ['#E41210ff', '#000000ff', '#FFFEF5ff'],
        video: 'gears.webm',
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [
            {
                audio: 'gears 1.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'gears 2.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'gears 3.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'gears 4.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'gears 5.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'gears 6.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            
        ]
    },
    {
        colors: ['rgb(76, 195, 255)', '#162017ff', '#FFFEFFff'],
        video: 'cn.webm',
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [
            {
                audio: 'cn 1.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'cn 2.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'cn 3.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'cn 4.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            }
            
        ]
    },
    {
        colors: ['#FEDD4Fff', 'rgb(72, 84, 111)', '#000000ff'],
        video: 'new robot.webm',
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [
            {
                audio: 'new robot 2.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'new robot 3.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            }
            
        ]
    },
    {
        colors: ['#F16448ff', '#1A031Bff', '#010013ff'],
        video: 'crazy old clips.webm',
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 180,
        imgSpeed: 150,
        clips: [
            {
                audio: 'crazt old 8.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'crazy old 4.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'crazy old 5.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'crazy old 6.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'crazy old beats.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            },
            {
                audio: 'old crazy 1.mp3',
                images: ['1_sad.png', '2_sad.png', '3_sad.png'],
                bgSpeed: 175,
            }
            
        ]
    },
    {
        colors: ['#DEB02Fff', '#322C43ff', '#FFFEF5ff'],
        video: 'no-visuals.webm',
        images: ['1_sad.png', '2_sad.png', '3_sad.png'],
        bgSpeed: 180,
        imgSpeed: 150,
    },
    {
        colors: ['rgb(15, 148, 249)', 'rgb(0, 0, 49)', '#031A8Dff'],
        video: 'no-visuals.webm',
        images: ['1_smile-inverted.png', '2_smile-inverted.png', '3_smile-inverted.png'],
        bgSpeed: 180,
        imgSpeed: 150,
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
        imgSpeed: clip.imgSpeed || baseImgSpeed,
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

async function ensureCollectionLoaded(sceneIndex) {
    const collection = scenes[sceneIndex];
    if (!collection || collection.loaded) return;

    isLoadingCollection = true;
    if (!isPlaying) {
        setPromptState('loading');
    }

    const preloadTasks = [preloadImage(PHRASE_BOARD_SRC)];

    collection.clips.forEach(clip => {
        if (!clip.audio && clip.audioSrc) {
            const audioEl = new Audio();
            audioEl.preload = 'auto';
            audioEl.src = clip.audioSrc;
            clip.audio = audioEl;
            preloadTasks.push(waitForMediaReady(audioEl));
        } else if (clip.audio) {
            preloadTasks.push(waitForMediaReady(clip.audio));
        }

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
prevBtn.title = 'Предыдущий клип';

const clipCounter = document.createElement('span');
clipCounter.className = 'clip-counter';

const nextBtn = document.createElement('button');
nextBtn.type = 'button';
nextBtn.className = 'clip-btn';
nextBtn.textContent = '▶';
nextBtn.title = 'Следующий клип / Старт';

const stopBtn = document.createElement('button');
stopBtn.type = 'button';
stopBtn.className = 'clip-btn';
stopBtn.textContent = '■';
stopBtn.title = 'Стоп';

const repeatClipBtn = document.createElement('button');
repeatClipBtn.type = 'button';
repeatClipBtn.className = 'clip-btn';
repeatClipBtn.textContent = '🔂 1x';
repeatClipBtn.title = 'Повторять текущий клип (рипит)';

const loopBtn = document.createElement('button');
loopBtn.type = 'button';
loopBtn.className = 'clip-btn';
loopBtn.textContent = '🔁 off';
loopBtn.title = 'Играть всю коллекцию по кругу';

const muteBtn = document.createElement('button');
muteBtn.type = 'button';
muteBtn.className = 'clip-btn';
muteBtn.textContent = '🔊';
muteBtn.title = 'Выключить / включить звук';

const volumeSlider = document.createElement('input');
volumeSlider.type = 'range';
volumeSlider.className = 'volume-slider';
volumeSlider.min = '0';
volumeSlider.max = '1';
volumeSlider.step = '0.01';
volumeSlider.value = String(currentVolume);
volumeSlider.title = 'Громкость';

const volumeLabel = document.createElement('span');
volumeLabel.className = 'volume-label';
volumeLabel.textContent = `${Math.round(currentVolume * 100)}%`;

function updateLoopButton() {
    loopBtn.textContent = isLooping ? '🔁 loop' : '🔁 off';
    loopBtn.classList.toggle('clip-btn--active', isLooping);
}

function updateRepeatButtons() {
    repeatClipBtn.textContent = repeatCurrentClip ? '🔂 on' : '🔂 1x';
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
    if (!isPlaying) return;
    stopRequested = true;
    switchCollectionRequested = false;
    if (activeAudio) {
        activeAudio.pause();
    }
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
    if (!Array.isArray(phrases) || phrases.length === 0) return '';
    const randomIndex = Math.floor(Math.random() * phrases.length);
    return phrases[randomIndex];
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

    const imageTimer = setInterval(() => {
        imgIndex = (imgIndex + 1) % currentImages.length;
        sceneImage.src = currentImages[imgIndex];
    }, clip.imgSpeed);

    const currentColors = clip.colors;
    let colorIndex = 0;
    while (!currentMusic.ended && !currentMusic.paused && !stopRequested && !switchClipRequested) {
        document.body.style.backgroundColor = currentColors[colorIndex];
        await sleep(clip.bgSpeed);
        colorIndex = (colorIndex + 1) % currentColors.length;
    }

    clearInterval(imageTimer);
    currentMusic.pause();
    if (activeAudio === currentMusic) {
        activeAudio = null;
    }
}

async function startCollection(startIdx = 0) {
    if (isPlaying) return;

    isPlaying = true;
    stopRequested = false;
    switchClipRequested = false;
    switchCollectionRequested = false;
    setPromptState('loading');
    document.body.append(sceneVideo, sceneVideo2, sceneImage);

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
    stopRequested = false;
    switchClipRequested = false;
    switchCollectionRequested = false;
    currentClipIdx = 0;

    setPromptState(isLoadingCollection ? 'loading' : 'welcome');
    updateCounterDisplay(getCurrentCollectionClips().length);
}

clipControls.append(prevBtn, clipCounter, nextBtn, stopBtn, repeatClipBtn, loopBtn, muteBtn, volumeSlider, volumeLabel);
document.body.append(clipControls);

const image = document.querySelector('.image');
if (image) {
    image.addEventListener('click', () => {
        /* инпут и если lnly то ава */
    });
}

document.querySelectorAll('img').forEach(img => {
    const currentSrc = img.getAttribute('src');
    if (currentSrc && !currentSrc.startsWith(ASSETS_PATH) && !currentSrc.startsWith('http') && !currentSrc.startsWith('data:')) {
        img.src = ASSETS_PATH + currentSrc;
    }
});
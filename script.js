console.log("Welcome to Spotify");

let songItemPlay = Array.from(document.getElementsByClassName('songItemPlay'));
let masterPlay = document.getElementById('masterPlay');
let masterSongName = document.getElementById('masterSongName');
let gif = document.getElementById('gif');
let myProgressBar = document.getElementById('myProgressBar');

// External buttons (inside phone)
let powerBtn = document.querySelector('.power');
let volUpBtn = document.querySelector('.vol-up');
let volDownBtn = document.querySelector('.vol-down');

let songs = [
    { songName: "Let me Love You", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songName: "Shape of You", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songName: "Blinding Lights", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songName: "Peaches", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songName: "Stay", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
    { songName: "Levitating", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songName: "Watermelon Sugar", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" },
    { songName: "Bad Habits", filePath: "songs/8.mp3", coverPath: "covers/8.jpg" },
    { songName: "Memories", filePath: "songs/9.mp3", coverPath: "covers/9.jpg" },
    { songName: "Save Your Tears", filePath: "songs/10.mp3", coverPath: "covers/7.jpg" },
];

let audioElement = new Audio(songs[0].filePath);
let songIndex = 0;
let phoneOn = true;

// Reset all buttons
const makeAllPlays = () => {
    songItemPlay.forEach((el) => {
        el.classList.remove('fa-pause-circle');
        el.classList.add('fa-play-circle');
    });
};

// Master Play
masterPlay.addEventListener('click', () => {
    if (!phoneOn) return;
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
        updateSongButton(songIndex, true);
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
        updateSongButton(songIndex, false);
    }
});

// Progress Bar
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

// Song List Buttons
songItemPlay.forEach((el, i) => {
    el.addEventListener('click', () => {
        if (!phoneOn) return;
        if (songIndex === i && !audioElement.paused) {
            audioElement.pause();
            updateSongButton(i, false);
            masterPlay.classList.remove('fa-pause-circle');
            masterPlay.classList.add('fa-play-circle');
            gif.style.opacity = 0;
        } else {
            songIndex = i;
            audioElement.src = songs[songIndex].filePath;
            masterSongName.innerText = songs[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();
            gif.style.opacity = 1;
            masterPlay.classList.remove('fa-play-circle');
            masterPlay.classList.add('fa-pause-circle');
            makeAllPlays();
            updateSongButton(i, true);
        }
    });
});

// Update Button State
function updateSongButton(index, isPlaying) {
    if (isPlaying) {
        songItemPlay[index].classList.remove('fa-play-circle');
        songItemPlay[index].classList.add('fa-pause-circle');
    } else {
        songItemPlay[index].classList.remove('fa-pause-circle');
        songItemPlay[index].classList.add('fa-play-circle');
    }
}

// Song Ended
audioElement.addEventListener('ended', () => {
    gif.style.opacity = 0;
    makeAllPlays();
    masterPlay.classList.remove('fa-pause-circle');
    masterPlay.classList.add('fa-play-circle');
});

// ==================
// Power + Volume
// ==================
powerBtn.addEventListener('click', () => {
    phoneOn = !phoneOn;
    let container = document.querySelector('.container');
    if (phoneOn) {
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
        audioElement.pause();
        makeAllPlays();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});
volUpBtn.addEventListener('click', () => {
    if (!phoneOn) return;
    audioElement.volume = Math.min(1, audioElement.volume + 0.1);
    console.log("Volume Up:", audioElement.volume.toFixed(1));
});
volDownBtn.addEventListener('click', () => {
    if (!phoneOn) return;
    audioElement.volume = Math.max(0, audioElement.volume - 0.1);
    console.log("Volume Down:", audioElement.volume.toFixed(1));
});

let songs = [
  { name: "Song 1", path: "songs/song1.mp3" },
  { name: "Song 2", path: "songs/song2.mp3" },
  { name: "Song 3", path: "songs/song3.mp3" },
];

let songIndex = 0;
let audio = new Audio(songs[songIndex].path);
let playBtn = document.getElementById('play');
let nextBtn = document.getElementById('next');
let prevBtn = document.getElementById('prev');
let progressBar = document.getElementById('progressBar');

// Display song list
let songItems = document.getElementById('songItems');
songs.forEach((song, index) => {
  let li = document.createElement('li');
  li.innerText = song.name;
  li.onclick = () => {
    songIndex = index;
    playSong();
  };
  songItems.appendChild(li);
});

function playSong() {
  audio.src = songs[songIndex].path;
  audio.play();
  playBtn.innerText = "⏸️";
}

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playBtn.innerText = "⏸️";
  } else {
    audio.pause();
    playBtn.innerText = "▶️";
  }
});

nextBtn.addEventListener('click', () => {
  songIndex = (songIndex + 1) % songs.length;
  playSong();
});

prevBtn.addEventListener('click', () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  playSong();
});

audio.addEventListener('timeupdate', () => {
  let progress = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progress || 0;
});

progressBar.addEventListener('input', () => {
  audio.currentTime = (progressBar.value * audio.duration) / 100;
});

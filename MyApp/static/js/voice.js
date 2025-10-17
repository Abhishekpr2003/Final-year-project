let currentAudio = null;
let progressIntervals = {};

function updateProgress(audioElement, progressElement) {
    if (progressIntervals[progressElement.id]) {
        clearInterval(progressIntervals[progressElement.id]);
    }

    progressIntervals[progressElement.id] = setInterval(() => {
        if (audioElement && audioElement.duration > 0) {
            const progress = (audioElement.currentTime / audioElement.duration) * 100;
            progressElement.style.width = `${progress}%`;
        }
    }, 100);

    audioElement.addEventListener("ended", () => {
        clearInterval(progressIntervals[progressElement.id]);
        progressElement.style.width = "0%";
    });
}

function stopAllVoices() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    Object.keys(progressIntervals).forEach(key => {
        clearInterval(progressIntervals[key]);
        const progressElement = document.getElementById(key);
        if (progressElement) {
            progressElement.style.width = "0%";
        }
    });

    currentAudio = null;
}

function playAudio(voiceId) {
    stopAllVoices();

    const audioElement = document.getElementById(`${voiceId}Audio`);
    const progressElement = document.getElementById(`progress-${voiceId}`);

    if (audioElement && progressElement) {
        currentAudio = audioElement;
        audioElement.play();

        updateProgress(audioElement, progressElement);
    } else {
        console.error(`Audio or progress element not found for ID: ${voiceId}`);
    }
}

document.getElementById("stopAllVoices").addEventListener("click", stopAllVoices);

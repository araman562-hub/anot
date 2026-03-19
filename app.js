

// ============ Lessons ============
const LESSONS = [
  {
    id: '1',
    word: 'Hello',
    phonetics: '/həˈloʊ/',
    tip: 'Start with a clear /h/ sound, then round your lips forward for the /oʊ/.',
  },
  {
    id: '2',
    word: 'World',
    phonetics: '/wɜːrld/',
    tip: 'Bring your lips together for /w/, then open them slowly while keeping the tongue back.',
  },
  {
    id: '3',
    word: 'Think',
    phonetics: '/θɪŋk/',
    tip: 'Place the tongue gently between the teeth for the /θ/ sound.',
  },
  {
    id: '4',
    word: 'Thank',
    phonetics: '/θæŋk/',
    tip: 'Same /θ/ as in "Think", but open your mouth wider for the short /æ/.',
  },
  {
    id: '5',
    word: 'Beautiful',
    phonetics: '/ˈbjuːtɪfl/',
    tip: 'Break it into parts: beau-ti-ful, and keep the long /uː/ smooth.',
  },
  {
    id: '6',
    word: 'Pronunciation',
    phonetics: '/prəˌnʌnsiˈeɪʃn/',
    tip: 'Focus on /prəˌnʌnsiˈeɪʃn/, making each syllable clear.',
  },
  {
    id: '7',
    word: 'Entrepreneur',
    phonetics: '/ˌɒntrəprəˈnɜːr/',
    tip: 'Stress the last syllable: entre-pre-NEUR. The final -eur is the /ɜːr/ sound (like "ur").',
  },
  {
    id: '8',
    word: 'Negotiation',
    phonetics: '/nɪˌɡoʊʃiˈeɪʃn/',
    tip: 'Say ne-go-shi-AY-shun. Soft /ɡ/, then clear /ʃ/ before -ation.',
  },
  {
    id: '9',
    word: 'Sophisticated',
    phonetics: '/səˈfɪstɪkeɪtɪd/',
    tip: 'So-FIS-ti-cat-ed. Stress the second syllable; the "ph" is the /f/ sound.',
  },
  {
    id: '10',
    word: 'Phenomenon',
    phonetics: '/fɪˈnɒmɪnən/',
    tip: 'phe-NOM-e-non. Stress the second syllable; avoid saying "phenomena" for singular.',
  },
  {
    id: '11',
    word: 'Conscientious',
    phonetics: '/ˌkɒnʃiˈenʃəs/',
    tip: 'Con-sci-EN-tious. The "sc" is pronounced /ʃ/; stress the third syllable.',
  },
  {
    id: '12',
    word: 'Hierarchy',
    phonetics: '/ˈhaɪərɑːrki/',
    tip: 'HI-er-ar-chy. Clear /h/ at the start; the "ch" is a /k/ sound.',
  },
  {
    id: '13',
    word: 'Colleague',
    phonetics: '/ˈkɒliːɡ/',
    tip: 'COL-league. Same stress as "college"; the -league rhymes with "league".',
  },
  {
    id: '14',
    word: 'Schedule',
    phonetics: '/ˈʃedjuːl/',
    tip: 'In British: /ˈʃedjuːl/. In American: /ˈskedʒuːl/. Pick one and stay consistent.',
  },
  {
    id: '15',
    word: 'Environment',
    phonetics: '/ɪnˈvaɪrənmənt/',
    tip: 'En-VY-ron-ment. Stress the second syllable; avoid /n/ before /v/.',
  },
  {
    id: '16',
    word: 'Specifically',
    phonetics: '/spəˈsɪfɪkli/',
    tip: 'Spe-CIF-i-cal-ly. Stress the second syllable; all five syllables matter.',
  },
  {
    id: '17',
    word: 'Recommendation',
    phonetics: '/ˌrekəmenˈdeɪʃn/',
    tip: 'Rec-o-men-DA-tion. Stress the fourth syllable; double M, single N.',
  },
  {
    id: '18',
    word: 'Conscious',
    phonetics: '/ˈkɒnʃəs/',
    tip: 'CON-scious. The "sci" is pronounced /ʃ/; one syllable after con-.',
  },
  {
    id: '19',
    word: 'Questionnaire',
    phonetics: '/ˌkwestʃəˈneər/',
    tip: 'Ques-tion-NAIRE. Stress the last syllable; the double N is like "nair".',
  },
  {
    id: '20',
    word: 'Entrepreneurship',
    phonetics: '/ˌɒntrəprəˈnɜːrʃɪp/',
    tip: 'Entre-pre-NEUR-ship. Same stress as entrepreneur, then add -ship.',
  },
  {
    id: '21',
    word: 'Nevertheless',
    phonetics: '/ˌnevərðəˈles/',
    tip: 'Never-the-LESS. Stress the last word; run "never the" together smoothly.',
  },
  {
    id: '22',
    word: 'Acknowledge',
    phonetics: '/əkˈnɒlɪdʒ/',
    tip: 'Ac-KNOW-ledge. Stress the second syllable; the "k" is silent at the start.',
  },
  {
    id: '23',
    word: 'Comfortable',
    phonetics: '/ˈkʌmftəbl/',
    tip: 'COM-fort-a-ble. Often said as "comf-tuh-bl" with three syllables in speech.',
  },
  {
    id: '24',
    word: 'February',
    phonetics: '/ˈfebruəri/',
    tip: 'FEB-ru-ar-y. Pronounce both /r/ sounds; avoid "Feb-yoo-ary".',
  },
  {
    id: '25',
    word: 'Worcestershire',
    phonetics: '/ˈwʊstərʃər/',
    tip: 'WUSS-ter-sher. The first "re" is silent; stress the first syllable.',
  },
  {
    id: '26',
    word: 'Comfortable',
    phonetics: '/ˈkʌmf.tə.bəl/',
    tip: 'Often reduced to three syllables /ˈkʌmf.tə.bəl/ instead of pronouncing every vowel clearly.',
  },
  {
    id: '27',
    word: 'Vegetable',
    phonetics: '/ˈvedʒ.tə.bəl/',
    tip: 'Say /ˈvedʒ.tə.bəl/ (VEJ-tə-bəl), not "ve-ge-ta-ble" with four full syllables.',
  },
  {
    id: '28',
    word: 'Chocolate',
    phonetics: '/ˈtʃɒk.lət/',
    tip: 'Usually pronounced with two syllables /ˈtʃɒk.lət/, not "cho-co-late".',
  },
  {
    id: '29',
    word: 'Wednesday',
    phonetics: '/ˈwenz.deɪ/',
    tip: 'Pronounce it /ˈwenz.deɪ/ (WENZ-day); the /d/ is silent in normal speech.',
  },
  {
    id: '30',
    word: 'Business',
    phonetics: '/ˈbɪz.nəs/',
    tip: 'Say /ˈbɪz.nəs/ (BIZ-nəs), not "bus-i-ness".',
  },
  {
    id: '31',
    word: 'Island',
    phonetics: '/ˈaɪ.lənd/',
    tip: 'The /s/ is silent: /ˈaɪ.lənd/, like "eye-lənd".',
  },
  {
    id: '32',
    word: 'Answer',
    phonetics: '/ˈæn.sər/',
    tip: 'The /w/ is silent: /ˈæn.sər/ (AN-sər), not "an-swer".',
  },
  {
    id: '33',
    word: 'Often',
    phonetics: '/ˈɒf.ən/',
    tip: 'Commonly pronounced /ˈɒf.ən/ (OFF-en); the /t/ is usually silent in modern English.',
  },
  {
    id: '34',
    word: 'Subtle',
    phonetics: '/ˈsʌt.əl/',
    tip: 'The /b/ is silent: /ˈsʌt.əl/ (SUT-əl).',
  },
  {
    id: '35',
    word: 'Castle',
    phonetics: '/ˈkæs.əl/',
    tip: 'The /t/ is silent: /ˈkæs.əl/ (KAS-əl).',
  },
  {
    id: '36',
    word: 'Climate',
    phonetics: '/ˈklaɪ.mət/',
    tip: 'Two syllables /ˈklaɪ.mət/ (KLY-mət), not "cli-mate" with a clear second vowel.',
  },
  {
    id: '37',
    word: 'Mirror',
    phonetics: '/ˈmɪr.ər/',
    tip: 'Link the two /r/ sounds smoothly: /ˈmɪr.ər/ (MIR-rər).',
  },
  {
    id: '38',
    word: 'Foreign',
    phonetics: '/ˈfɒr.ən/',
    tip: 'The /g/ is silent: /ˈfɒr.ən/ (FOR-ən).',
  },
  {
    id: '39',
    word: 'Machine',
    phonetics: '/məˈʃiːn/',
    tip: 'Pronounced /məˈʃiːn/ (mə-SHEEN); the "ch" is the /ʃ/ sound.',
  },
  {
    id: '40',
    word: 'Genre',
    phonetics: '/ˈʒɒn.rə/',
    tip: 'French-style /ˈʒɒn.rə/ (ZHON-rə); start with the /ʒ/ sound like in "measure".',
  },
  {
    id: '41',
    word: 'Chaos',
    phonetics: '/ˈkeɪ.ɒs/',
    tip: 'Say /ˈkeɪ.ɒs/ (KAY-oss); the "ch" here is /k/, not /tʃ/.',
  },
  {
    id: '42',
    word: 'Colonel',
    phonetics: '/ˈkɜːr.nəl/',
    tip: 'Spelled with "l"s but pronounced /ˈkɜːr.nəl/ (KER-nəl).',
  },
  {
    id: '43',
    word: 'Awkward',
    phonetics: '/ˈɔːk.wərd/',
    tip: 'Link /k/ and /w/: /ˈɔːk.wərd/ (AWK-wərd) without inserting an extra vowel.',
  },
  {
    id: '44',
    word: 'Comfort',
    phonetics: '/ˈkʌm.fərt/',
    tip: 'Stress the first syllable: /ˈkʌm.fərt/ (KUM-fərt).',
  },
  {
    id: '45',
    word: 'Success',
    phonetics: '/səkˈses/',
    tip: 'Weak first syllable /sək/ and strong second syllable /ˈses/: /səkˈses/.',
  },
];

// ============ Elements ============
const video = document.getElementById('video');
const videoPlaceholder = document.getElementById('video-placeholder');
const canvas = document.getElementById('mouth-canvas');
const ctx = canvas.getContext('2d');
const cameraBtn = document.getElementById('camera-btn');
const faceError = document.getElementById('face-error');
const speechBtn = document.getElementById('speech-btn');
const speechError = document.getElementById('speech-error');
const transcriptBox = document.getElementById('transcript-box');
const transcriptEl = document.getElementById('transcript');
const targetWordEl = document.getElementById('target-word');
const wordEl = document.getElementById('word');
const phoneticsEl = document.getElementById('phonetics');
const tipEl = document.getElementById('tip');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const hearBtn = document.getElementById('hear-btn');
const feedbackEl = document.getElementById('feedback-msg');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const searchFeedbackEl = document.getElementById('search-feedback');
const searchSuggestionsEl = document.getElementById('search-suggestions');

let state = {
  currentIndex: 0,
  cameraActive: false,
  stream: null,
  isListening: false,
  transcript: '',
  interimTranscript: '',
  faceMesh: null,
  landmarks: null,
  speechRecognition: null,
};

function getEnglishVoice() {
  const voices = speechSynthesis.getVoices();
  const en = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) ||
    voices.find(v => v.lang.startsWith('en-US')) ||
    voices.find(v => v.lang.startsWith('en'));
  return en || voices[0];
}

function speakWord(word) {
  if (!word || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word);
  u.lang = 'en-US';
  u.rate = 0.9;
  u.pitch = 1;
  const voice = getEnglishVoice();
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}

if (window.speechSynthesis) {
  speechSynthesis.getVoices();
  speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
}


function normalizeText(s) {
  return (s || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function isCorrectPronounciation(transcript, targetWord) {
  const t = normalizeText(transcript);
  const w = normalizeText(targetWord);
  if (!t) return false;
  return t === w || t.includes(w) || w.includes(t);
}

async function fetchDictionaryEntry(word) {
  const q = normalizeText(word);
  if (!q) return null;

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(q)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data) || !data[0]) return null;
    return data[0];
  } catch (e) {
    console.warn('Dictionary lookup failed', e);
    return null;
  }
}

function buildLessonFromDictionaryEntry(entry) {
  const rawWord = entry?.word || '';
  const normalized = rawWord.charAt(0).toUpperCase() + rawWord.slice(1);

  let phon = '';
  if (Array.isArray(entry?.phonetics)) {
    const withText = entry.phonetics.find((p) => p.text);
    if (withText?.text) phon = withText.text;
  }

  const phonetics = phon || `/${normalizeText(rawWord) || '...'}/`;

  return {
    id: String(LESSONS.length + 1),
    word: normalized || rawWord || 'Word',
    phonetics,
    tip: `Dictionary word. Focus on the stress and sounds in ${phonetics}.`,
  };
}

function getSearchSuggestions(query, limit = 6) {
  const q = normalizeText(query);
  if (!q) return [];

  const starts = [];
  const contains = [];

  LESSONS.forEach((lesson, index) => {
    const w = normalizeText(lesson.word);
    if (w.startsWith(q)) starts.push({ lesson, index });
    else if (w.includes(q)) contains.push({ lesson, index });
  });

  return [...starts, ...contains].slice(0, limit);
}

function renderSearchSuggestions(query) {
  if (!searchSuggestionsEl) return;

  const suggestions = getSearchSuggestions(query);

  if (!query || !suggestions.length) {
    searchSuggestionsEl.innerHTML = '';
    searchSuggestionsEl.classList.add('hidden');
    return;
  }

  searchSuggestionsEl.innerHTML = suggestions
    .map(({ lesson, index }) => `
      <li class="search-suggestion-item" data-index="${index}">
        <span>${lesson.word}</span>
        <span class="phonetics">${lesson.phonetics}</span>
      </li>
    `)
    .join('');

  searchSuggestionsEl.classList.remove('hidden');
}

function findLessonIndexByWord(query) {
  const q = normalizeText(query);
  if (!q) return -1;

  const exactIndex = LESSONS.findIndex((l) => normalizeText(l.word) === q);
  if (exactIndex !== -1) return exactIndex;

  const partialIndex = LESSONS.findIndex((l) => {
    const w = normalizeText(l.word);
    return w.includes(q) || q.includes(w);
  });

  return partialIndex;
}

async function handleSearch() {
  if (!searchInput || !searchFeedbackEl) return;
  const value = searchInput.value;
  const index = findLessonIndexByWord(value);

  if (index !== -1) {
    state.currentIndex = index;
    updateLesson();
    searchFeedbackEl.textContent = '';
    searchFeedbackEl.className = 'search-feedback';

    if (searchSuggestionsEl) {
      searchSuggestionsEl.innerHTML = '';
      searchSuggestionsEl.classList.add('hidden');
    }
    return;
  }

  searchFeedbackEl.textContent = 'Searching dictionary...';
  searchFeedbackEl.className = 'search-feedback';

  const entry = await fetchDictionaryEntry(value);
  if (!entry) {
    searchFeedbackEl.textContent = 'Word not found in the current list or dictionary.';
    searchFeedbackEl.className = 'search-feedback not-found';
    return;
  }

  const dictWord = entry.word || value;
  let lessonIndex = findLessonIndexByWord(dictWord);

  if (lessonIndex === -1) {
    const lessonFromDict = buildLessonFromDictionaryEntry(entry);
    LESSONS.push(lessonFromDict);
    lessonIndex = LESSONS.length - 1;
  }

  state.currentIndex = lessonIndex;
  updateLesson();
  searchFeedbackEl.textContent = 'Loaded from dictionary.';
  searchFeedbackEl.className = 'search-feedback';

  if (searchInput) {
    searchInput.value = LESSONS[lessonIndex].word;
  }

  if (searchSuggestionsEl) {
    searchSuggestionsEl.innerHTML = '';
    searchSuggestionsEl.classList.add('hidden');
  }
}


const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

function initSpeech() {
  if (!SpeechRecognitionAPI) {
    speechError.textContent = 'Your browser does not support speech recognition. Please try Chrome or Edge.';
    return;
  }

  const recognition = new SpeechRecognitionAPI();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';
  recognition.maxAlternatives = 3;

  recognition.onresult = (event) => {
    let final = '';
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      const text = result[0]?.transcript ?? '';
      if (result.isFinal) {
        final += text;
      } else {
        interim += text;
      }
    }
    if (final) state.transcript += final;
    state.interimTranscript = interim;
    updateTranscript();
  };

  recognition.onerror = (e) => {
    const err = e.error;
    if (err === 'aborted') return;
    if (err === 'no-speech') speechError.textContent = 'No speech detected. Please try again.';
    else if (err === 'audio-capture') speechError.textContent = 'Could not access the microphone.';
    else if (err === 'not-allowed') speechError.textContent = 'Please allow microphone access in your browser.';
    else speechError.textContent = 'An error occurred during speech recognition. Please try again.';
  };

  recognition.onend = () => {
    state.isListening = false;
    speechBtn.textContent = '🎤 Start recording';
    speechBtn.classList.remove('recording');
    drawMouth();

    const lesson = LESSONS[state.currentIndex];
    const target = lesson?.word || '';
    const said = state.transcript.trim();

    if (said && !isCorrectPronounciation(said, target)) {
      feedbackEl.textContent = 'Pronunciation not correct. Listen to the correct pronunciation ↓';
      feedbackEl.className = 'feedback-msg wrong';
      setTimeout(() => speakWord(target), 500);
    } else if (said && isCorrectPronounciation(said, target)) {
      feedbackEl.textContent = 'Great job! Correct pronunciation ✓';
      feedbackEl.className = 'feedback-msg correct';
    } else if (!said) {
      feedbackEl.textContent = 'No word detected. Listen to the correct pronunciation.';
      feedbackEl.className = 'feedback-msg wrong';
      speakWord(target);
    }
  };

  state.speechRecognition = recognition;
}

function startListening() {
  if (!state.speechRecognition) return;
  state.transcript = '';
  state.interimTranscript = '';
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback-msg';
  transcriptBox.classList.remove('hidden');
  updateTranscript();
  speechSynthesis.cancel();
  state.speechRecognition.start();
  state.isListening = true;
  speechBtn.textContent = '⏹ Stop recording';
  speechBtn.classList.add('recording');
}

function stopListening() {
  if (state.speechRecognition) state.speechRecognition.stop();
}

function updateTranscript() {
  transcriptEl.innerHTML = state.transcript + '<span class="interim">' + state.interimTranscript + '</span>';
}

// ============ MediaPipe Face Mesh ============
async function initFaceMesh() {
  try {
    const { FaceMesh } = await import('https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4/+esm');
    const faceMesh = new FaceMesh({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4/${file}`,
    });

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    faceMesh.onResults((results) => {
      if (results.multiFaceLandmarks?.[0]) {
        state.landmarks = results.multiFaceLandmarks[0];
      } else {
        state.landmarks = null;
      }
    });

    state.faceMesh = faceMesh;
    faceError.textContent = '';
    return true;
  } catch (e) {
    console.warn('MediaPipe Face Mesh:', e);
    faceError.textContent = 'Lip tracking is not available. Use the animated mouth illustration instead.';
    return false;
  }
}

async function processVideoFrame() {
  if (!state.faceMesh || !video || video.readyState < 2) return;
  try {
    await state.faceMesh.send({ image: video });
  } catch (e) {
    console.warn('Face mesh:', e);
  }
  requestAnimationFrame(processVideoFrame);
}

// ============ Camera ============
async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: 'user' },
    });
    video.srcObject = stream;
    video.classList.add('active');
    videoPlaceholder.classList.add('hidden');
    state.stream = stream;
    state.cameraActive = true;
    cameraBtn.textContent = 'Stop lip tracking';
    cameraBtn.classList.add('active');

    video.onloadedmetadata = () => {
      video.play();
      if (state.faceMesh) processVideoFrame();
    };
  } catch (e) {
    faceError.textContent = 'Could not access the camera. Please check permissions.';
  }
}

function stopCamera() {
  state.stream?.getTracks().forEach((t) => t.stop());
  state.stream = null;
  state.cameraActive = false;
  state.landmarks = null;
  video.srcObject = null;
  video.classList.remove('active');
  videoPlaceholder.classList.remove('hidden');
  cameraBtn.textContent = 'Start lip tracking';
  cameraBtn.classList.remove('active');
  drawMouth();
}

// ============ Drawing mouth, lips, and jaw ============
const LIP_INDICES = {
  upper: [61, 185, 40, 39, 0, 267, 269, 270],
  lower: [146, 91, 181, 84, 17, 314, 405, 321],
};
// Jaw line - from chin to cheek
const JAW_INDICES = [152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];

function drawFaceMeshLandmarks() {
  if (!state.landmarks?.length) return false;

  const pts = state.landmarks;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  const scaleX = w;
  const scaleY = h;
  const toCanvas = (p) => ({ x: (1 - p.x) * scaleX, y: p.y * scaleY });

  // Jaw line
  ctx.beginPath();
  JAW_INDICES.forEach((i, idx) => {
    const p = pts[i];
    if (p) {
      const { x, y } = toCanvas(p);
      idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
  });
  ctx.strokeStyle = 'rgba(126, 184, 218, 0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Upper lip
  ctx.beginPath();
  LIP_INDICES.upper.forEach((i, idx) => {
    const p = pts[i];
    if (p) {
      const { x, y } = toCanvas(p);
      idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(26, 138, 242, 0.4)';
  ctx.fill();
  ctx.strokeStyle = '#33a6ff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Lower lip
  ctx.beginPath();
  LIP_INDICES.lower.forEach((i, idx) => {
    const p = pts[i];
    if (p) {
      const { x, y } = toCanvas(p);
      idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(89, 191, 255, 0.5)';
  ctx.fill();
  ctx.strokeStyle = '#59bfff';
  ctx.lineWidth = 2;
  ctx.stroke();

  return true;
}

function drawAnimatedMouth() {
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;

  ctx.clearRect(0, 0, w, h);

  ctx.beginPath();
  ctx.ellipse(cx, cy, w * 0.4, h * 0.45, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#1e3a5f';
  ctx.fill();
  ctx.strokeStyle = '#59bfff';
  ctx.lineWidth = 2;
  ctx.stroke();

  const mouthOpen = state.isListening ? 15 + Math.sin(Date.now() / 100) * 5 : 5;
  const mouthWidth = 60 + (state.isListening ? 10 : 0);

  // Upper lip
  ctx.beginPath();
  ctx.moveTo(cx - mouthWidth, cy);
  ctx.quadraticCurveTo(cx - mouthWidth / 2, cy - 10, cx, cy - mouthOpen);
  ctx.quadraticCurveTo(cx + mouthWidth / 2, cy - 10, cx + mouthWidth, cy);
  ctx.strokeStyle = '#33a6ff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Lower lip
  ctx.beginPath();
  ctx.moveTo(cx - mouthWidth, cy);
  ctx.quadraticCurveTo(cx - mouthWidth / 2, cy + 12, cx, cy + mouthOpen);
  ctx.quadraticCurveTo(cx + mouthWidth / 2, cy + 12, cx + mouthWidth, cy);
  ctx.strokeStyle = '#59bfff';
  ctx.lineWidth = 3;
  ctx.stroke();

  if (state.isListening) {
    ctx.beginPath();
    ctx.ellipse(cx, cy + mouthOpen / 2, mouthWidth * 0.6, mouthOpen, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(26, 138, 242, 0.35)';
    ctx.fill();
  }
}

function drawMouth() {
  if (!ctx) return;

  const rect = canvas.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  const hasLandmarks = state.cameraActive && state.landmarks?.length;
  const drawn = hasLandmarks && drawFaceMeshLandmarks();
  if (!drawn) drawAnimatedMouth();

  requestAnimationFrame(drawMouth);
}

function updateLesson() {
  const lesson = LESSONS[state.currentIndex];
  wordEl.textContent = lesson.word;
  phoneticsEl.textContent = lesson.phonetics;
  tipEl.textContent = lesson.tip;
  targetWordEl.textContent = lesson.word;
  feedbackEl.textContent = '';

  if (searchFeedbackEl) {
    searchFeedbackEl.textContent = '';
    searchFeedbackEl.className = 'search-feedback';
  }
  if (searchSuggestionsEl) {
    searchSuggestionsEl.innerHTML = '';
    searchSuggestionsEl.classList.add('hidden');
  }

  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.disabled = state.currentIndex === LESSONS.length - 1;
}


cameraBtn.addEventListener('click', () => {
  if (state.cameraActive) stopCamera();
  else startCamera();
});

speechBtn.addEventListener('click', () => {
  if (state.isListening) stopListening();
  else startListening();
});

prevBtn.addEventListener('click', () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    updateLesson();
  }
});

nextBtn.addEventListener('click', () => {
  if (state.currentIndex < LESSONS.length - 1) {
    state.currentIndex++;
    updateLesson();
  }
});

hearBtn.addEventListener('click', () => {
  const lesson = LESSONS[state.currentIndex];
  if (lesson?.word) {
    speakWord(lesson.word);
    feedbackEl.textContent = 'Listen to the correct pronunciation...';
    feedbackEl.className = 'feedback-msg';
  }
});

if (searchBtn && searchInput) {
  searchBtn.addEventListener('click', handleSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
  searchInput.addEventListener('input', () => {
    if (searchFeedbackEl) {
      searchFeedbackEl.textContent = '';
      searchFeedbackEl.className = 'search-feedback';
    }
    renderSearchSuggestions(searchInput.value);
  });
}

if (searchSuggestionsEl) {
  searchSuggestionsEl.addEventListener('click', (e) => {
    const item = e.target.closest('.search-suggestion-item');
    if (!item) return;
    const index = Number(item.dataset.index);
    if (Number.isNaN(index)) return;

    state.currentIndex = index;
    updateLesson();

    if (searchInput) {
      searchInput.value = LESSONS[index].word;
    }

    searchSuggestionsEl.innerHTML = '';
    searchSuggestionsEl.classList.add('hidden');
  });
}


async function init() {
  initSpeech();
  await initFaceMesh();
  updateLesson();
  drawMouth();

  window.addEventListener('resize', () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
  });
}

init();

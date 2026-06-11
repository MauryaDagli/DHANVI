
(function () {
  'use strict';

  /* ──────────────────────────────────────────────
     ★ CONFIGURATION ★
     ────────────────────────────────────────────── */
  const CORRECT_PASSWORD = '27071334';
  const WRONG_MESSAGES = [
    "That's not it. Try again, softly.",
    "Close... but not quite.",
    "Think deeper. You know the answer.",
    "Not this one. Breathe and try again.",
  ];
  const MUSIC_VOLUME = 0.3;

  // Data Arrays
  const REASONS = [
    // --- Observant / Specific ---
    "Because you remember the smallest things people say and then act on them weeks later like it's nothing — and nobody notices except me.",
    "Because you argue with your own thoughts out loud and somehow both sides make sense.",
    "Because your voice changes pitch when you're excited about something and you don't even realize it.",
    "Because you treat stray animals with the same seriousness most people reserve for job interviews.",
    "Because your overthinking isn't a flaw — it's just your mind refusing to be lazy about anything that matters.",

    // --- Funny / Teasing ---
    "Because you can eat an unreasonable amount of food and still claim you're 'not even that hungry.'",
    "Because you get personally offended by bad grammar, even in random strangers' texts.",
    "Because your idea of being subtle is about as subtle as a fire alarm.",
    "Because you say 'I don't care' with more emotional investment than most people put into wedding vows.",
    "Because watching you try to stay mad at someone you love is genuinely the most entertaining show I've ever seen. You last about eleven minutes.",

    // --- Emotional / Deep ---
    "Because you carry other people's sadness like it's your responsibility to fix it, even when nobody asked you to.",
    "Because you check on people who forgot to check on you. That takes a kind of strength I don't think you measure correctly.",
    "Because you make spaces feel safe without trying to. People just breathe easier around you.",
    "Because you love with your whole attention, and I've never seen anyone do that without eventually getting exhausted — except you.",
    "Because you'd rather understand someone than judge them, and in a world that judges first, that's almost radical.",

    // --- Unexpected ---
    "Because the way you organize things reveals how your brain works, and your brain works beautifully chaotic.",
    "Because you ask 'why do you love me' not because you doubt it — but because the answer keeps mattering to you. And that matters to me.",
    "Because you still get nervous about things you're clearly good at, and that combination of skill and doubt is oddly magnetic.",
    "Because you notice when someone at the table goes quiet, and you bring them back in without making it obvious.",
    "Because your laugh has levels. The polite one. The surprised one. And then the real one — the one that takes over your whole face.",

    // --- One-liners ---
    "Because 'fine' means fourteen different things when you say it, and I've learned twelve.",
    "Because you make even airports feel less lonely.",
    "Because your playlist is basically a diary with better production value.",
    "Because you give advice you don't follow, and it's always the right advice.",
    "Because you remember how someone likes their coffee but forget where you put your own phone.",

    // --- Hidden truths ---
    "Because you protect yourself by acting like things don't bother you, and I love that you trust me enough to sometimes admit they do.",
    "Because you fight for people silently — fixing things behind the scenes without needing credit.",
    "Because your silence is louder than most people's words, and I've learned to listen to it.",
    "Because the version of you that exists at 2 AM, tired, unfiltered, talking about nothing important — that's my favorite version.",
    "Because you don't need me to fix things. You just need me to sit there while you figure it out yourself. And I'd sit there forever.",

    // --- Warm / Genuine ---
    "Because you put thought into gifts that most people wouldn't even notice — but the person always does.",
    "Because your stubbornness isn't annoying; it's just passion wearing casual clothes.",
    "Because even when you're wrong, the logic behind why you thought you were right is genuinely impressive.",
    "Because you make ordinary days feel like they have a plot.",
    "Because I keep finding new reasons, and the fact that this list doesn't have an ending is kind of the whole point.",

    // --- The question itself ---
    "Because you keep asking this question. And the fact that the answer still matters to you — that's the reason underneath all the other reasons.",
    "Because every time I think I've explained it completely, you do something new that makes me realize I hadn't even started.",
    "Because I didn't plan on any of this, and the unplanned version turned out better than anything I could have designed."
  ];
  const QA_DATA = [
    // --- Core / emotional ---
    { q: "Why do you love me?", a: "Because I tried not to, once, just to test the theory. It lasted about half a day. The theory failed." },
    { q: "What do you notice about me first?", a: "Not your face, surprisingly. Your energy. You shift the temperature of a room before you even say anything." },
    { q: "What do you think I hide?", a: "How much effort you put into appearing effortless. You work harder than you let anyone see." },
    { q: "What is my biggest habit?", a: "Overthinking things that already went well. You replay wins like they were almost-losses." },
    { q: "What makes me hard to explain?", a: "You're multiple contradictions in one person and somehow none of them conflict. Explaining you to someone else always sounds incomplete." },
    { q: "Why do you stay?", a: "Because 'staying' implies I considered leaving. I didn't. The question never opened." },
    { q: "What part of me do you think I underestimate?", a: "Your effect on people. You genuinely don't see how much weight your words carry." },
    { q: "What version of me do you remember most?", a: "The one sitting in comfortable silence with me — not trying to be anything, just being there. That one lives rent-free." },
    { q: "What do you think my mind is always doing?", a: "Running a background simulation of every possible outcome of every conversation, even ones that ended hours ago." },
    { q: "What do you think I don't realize about myself?", a: "That the thing you think makes you 'too much' is exactly the thing that makes people stay." },

    // --- Playful / teasing ---
    { q: "Am I dramatic?", a: "You're not dramatic. You're emotionally high-definition. There's a difference. Probably." },
    { q: "Do I talk too much?", a: "You talk exactly the right amount. Except when you're explaining a dream — then the runtime exceeds most feature films." },
    { q: "Am I annoying?", a: "Only when you pretend you're not hungry and then eat half my food. That's not annoying, that's theft." },
    { q: "What's my most predictable moment?", a: "The exact second you say 'I'm not tired' and then fall asleep within nine minutes. I've timed it." },
    { q: "Do I overthink?", a: "You don't overthink. You just think in 4K while the rest of us are still buffering." },
    { q: "What would you change about me?", a: "Your belief that you need changing. I'd uninstall that if I could." },
    { q: "What's the funniest thing about me?", a: "How genuinely confused you get when someone doesn't match your level of effort. Like it's a system error." },
    { q: "Do I scare you?", a: "Sometimes. Not in a threatening way. More like — you see things I didn't plan on anyone seeing." },

    // --- Deep / observant ---
    { q: "What do you think I need most?", a: "To hear that you're enough. Not in a motivational-poster way. In a 'please stop auditing yourself' way." },
    { q: "How do you know when I'm upset?", a: "You start replying in shorter sentences. And your humor gets sharper. It's your emotional armor loading up." },
    { q: "What do you think my biggest fear is?", a: "Being misunderstood by the people who matter. Not strangers — you've made peace with them. It's the inner circle that keeps you up at night." },
    { q: "What do you think keeps me up at night?", a: "Conversations you wanted to have differently. Not regrets, exactly — more like director's cuts you wish you could release." },
    { q: "Do you think I'm strong?", a: "I think you're exhaustingly strong. And I think sometimes you wish someone would notice you don't always want to be." },
    { q: "When do I look happiest?", a: "When you forget someone is watching. When you're mid-laugh or deep in a thought that amuses only you." },
    { q: "What do you wish I knew?", a: "That asking 'why do you love me' doesn't make you insecure. It makes you someone who still cares that the answer is real." },
    { q: "What do I do when I'm nervous?", a: "You talk slightly faster, touch your face more, and start over-explaining things that don't need explaining. It's honestly endearing." },
    { q: "What do I do when I trust someone?", a: "You stop editing yourself. The grammar gets messier, the thoughts get longer, and you stop managing how you sound." },

    // --- Relationship-specific ---
    { q: "What's the hardest thing about loving me?", a: "That sometimes you don't believe me when I say something good about you. Not because of doubt — because you haven't filed it as true yet." },
    { q: "What's the easiest thing about loving you?", a: "That you make effort feel natural. Loving you doesn't feel like work — it feels like gravity. You just fall toward it." },
    { q: "What moment changed how you see me?", a: "The first time you said something vulnerable without packaging it in humor first. That was when I realized you were letting me actually in." },
    { q: "When did you know?", a: "There wasn't one moment. It was a slow accumulation — like a word you hear so many times it suddenly becomes your favorite." },
    { q: "What do you remember about our first conversation?", a: "That it ended too fast and I kept thinking about what I should've said better. Which, looking back, was the first sign." },
    { q: "What's something I said that you never forgot?", a: "You probably don't even remember saying it — that's the thing. The most important things you say feel casual to you." },
    { q: "Do you ever get tired of me?", a: "I get tired near you sometimes. But tired of you? No. Those are structurally different sentences." },
    { q: "How do you handle my moods?", a: "I listen to the weather report — your voice, your message length, your emoji frequency — and I adjust. I've gotten decent at forecasting." },

    // --- Identity / Self ---
    { q: "What color am I?", a: "Something between warm amber and soft terracotta. Not loud enough to overwhelm, not quiet enough to ignore." },
    { q: "What song am I?", a: "Something with a slow intro that you almost skip, but then the middle hits and you realize you would've missed something extraordinary." },
    { q: "If I were a season, which one?", a: "Late monsoon. When the rain has settled into a rhythm, everything smells like earth, and the world feels freshly apologetic." },
    { q: "What's my superpower?", a: "Emotional pattern recognition. You read rooms faster than most people read menus." },
    { q: "What's my weakness?", a: "You absorb other people's pain like it's contagious. You're empathetic to the point of self-damage sometimes." },
    { q: "What word describes me?", a: "Layered. Not complicated — layered. There's a difference. Complicated means confusing. Layered means worth the patience." },
    { q: "How would you describe me to a stranger?", a: "I'd say 'you'll probably underestimate her at first, and then spend the rest of the time catching up to how wrong you were.'" },
    { q: "What do you think I'm best at?", a: "Making people feel important without performing it. You just... aim your attention at someone and they feel real." },

    // --- Reflective / meta ---
    { q: "Do you actually know me?", a: "Not completely. But I know enough to know that 'completely' isn't the goal. The goal is to keep learning. And I haven't gotten bored of the syllabus." },
    { q: "What would you say if I stopped asking 'why do you love me'?", a: "I'd probably start worrying. Your asking means you still want it to be real. The day you stop asking might mean you've stopped caring, and that would be worse." },
    { q: "Is this real?", a: "If 'real' means I think about you during tasks that have nothing to do with you — yes. Annoyingly, persistently real." },
    { q: "What would you miss most?", a: "The way you narrate your own life in real time, like you're the protagonist and the commentary track simultaneously." },
    { q: "Do you think about the future?", a: "I think about Tuesday. And what you'd want for dinner. And whether you'll laugh at this page. The future lives in small things." },
    { q: "What are you afraid of losing?", a: "The version of myself that exists because of you. You didn't just enter my life — you edited it." },
    { q: "When do you love me most?", a: "When you're not trying to be lovable. When you're just there, slightly messy, fully yourself." },
    { q: "What do you think when I cry?", a: "That it's probably been building for days, because you hold things in like it's a competitive sport." },
    { q: "What do you think when I'm quiet?", a: "That your brain is loud. Quiet on the outside usually means a thunderstorm on the inside with you." },

    // --- Surprise / unexpected ---
    { q: "If I had a warning label, what would it say?", a: "'Caution: will remember everything you said and bring it up at the worst possible moment. Also, surprisingly warm.'" },
    { q: "What's my most annoying trait?", a: "You ask 'does this make sense?' after saying something that made perfect sense. Every single time. It's almost performance art." },
    { q: "What's the most 'me' thing I do?", a: "Helping someone while simultaneously complaining about helping them. The complaint is fake. The help is real." },
    { q: "Do I make your life easier or harder?", a: "Yes. Both. Simultaneously. That's not a cop-out — it's just an accurate engineering report." },
    { q: "What have you learned from me?", a: "That paying attention is a form of love. You taught me that without ever giving a lecture about it." },
    { q: "What would break your heart?", a: "Watching you shrink yourself to fit somewhere you should've outgrown." },
    { q: "What's one thing you've never told me?", a: "That sometimes I re-read our old conversations not because I miss them, but because I'm studying how we became this." },
    { q: "How do you see me in ten years?", a: "Still asking this question. Still not believing the answer. Still worth every syllable of it." },
  ];
  const OBSERVATIONS = [
    "She asks questions like she's trying to map the entire emotional weather of a room before she decides whether to take off her coat.",
    "She says 'it's fine' with a micro-expression that clearly means 'please understand without making me explain.' Success rate of actually being fine: roughly 14%.",
    "She comforts people by matching their energy first — not by jumping straight to solutions. She sits inside the feeling before she tries to fix it.",
    "She hides stress by becoming more organized. The cleaner her surroundings get, the louder her head probably is.",
    "She protects herself by going quiet. Not cold — just quiet. The withdrawal is measured, deliberate, and almost impossible to notice unless you're paying close attention.",
    "She laughs harder at things she didn't expect. Surprise is her favorite comedy genre.",
    "She apologizes for things that aren't her fault, not because she believes she's wrong — but because she'd rather absorb the discomfort than let it sit in the room.",
    "She deflects compliments like they're mildly inconvenient. Accepting one without redirecting it takes visible effort.",
    "She remembers conversations people forgot they had with her. Her memory is essentially an emotional search engine with no delete button.",
    "She tests trust by sharing something small and watching what happens to it. If it comes back undamaged, she shares something bigger.",
    "She changes the atmosphere of a group just by being fully present. Not by being loud — by being engaged. People lean in without realizing they're doing it.",
    "She acts differently when she's truly angry versus performatively angry. The performance version includes hand gestures. The real version goes still.",
    "She gives more to people who give less, not because she doesn't notice the imbalance — but because she decided their ceiling isn't her floor.",
    "She overthinks replies to important messages, types three drafts, sends the first one anyway, then re-reads it seven times wondering if it landed right.",
    "She carries herself like she's fine alone, but the way she lights up when someone remembers a detail about her says otherwise.",
    "She notices when someone's mood shifts mid-conversation and adjusts her own tone to meet them there. It's seamless. Almost clinical in precision.",
    "She treats vulnerability like a controlled substance — doses it carefully, only in trusted company, and always monitors the reaction.",
    "She holds eye contact a beat longer than most people when she actually means what she's saying. It's her sincerity signature.",
    "She gets frustrated not when people disagree with her, but when they don't try to understand before disagreeing. Effort matters more to her than alignment.",
    "She fills silence only when it becomes uncomfortable for others, not for herself. She's perfectly fine in quiet — she just doesn't want anyone else to drown in it.",
    "She has a specific voice for when she's about to say something honest that she hasn't rehearsed. It's softer. Slower. Like she's handling the words carefully.",
    "She takes care of people in ways that don't look like care — refilling someone's water, remembering an allergy, adjusting plans without announcing it.",
    "She never brags about the things she's actually good at. The things she flexes are usually the safe ones. The real talents stay filed under 'it's not a big deal.'",
    "She forgives faster than she forgets. The forgiveness is genuine. The memory is just... thorough."
  ];

  /* ──────────────────────────────────────────────
     STEP SEQUENCE & PROGRESS MAP
     ────────────────────────────────────────────── */
  const STEP_SEQUENCE = [
    'intro', '1', 'img1', '2', '3', 'img2', '4', '5', 'img3', 'final'
  ];

  const PROGRESS_MAP = {
    '1': 1, 'img1': 1,
    '2': 2,
    '3': 3, 'img2': 3,
    '4': 4,
    '5': 5, 'img3': 5,
    'final': 5,
  };

  let currentStepIndex = 0;
  let isTransitioning = false;

  /* ──────────────────────────────────────────────
     DOM REFERENCES
     ────────────────────────────────────────────── */
  const lockScreen     = document.getElementById('lock-screen');
  const passwordInput  = document.getElementById('password-input');
  const unlockBtn      = document.getElementById('unlock-btn');
  const errorMsg       = document.getElementById('error-msg');
  const mainContent    = document.getElementById('main-content');
  const whyArchiveSection = document.getElementById('why-archive-section');
  const viewContainer  = document.getElementById('view-container');
  const progressBar    = document.getElementById('progress-bar');
  const progressDots   = document.querySelectorAll('.progress-dot');
  
  const musicToggle    = document.getElementById('music-toggle');
  const bgMusic        = document.getElementById('bg-music');
  const musicIconOn    = document.getElementById('music-icon-on');
  const musicIconOff   = document.getElementById('music-icon-off');
  
  const finalRevealBtn = document.getElementById('final-reveal-btn');
  const finalHidden    = document.getElementById('final-hidden');
  const canvas         = document.getElementById('particles-canvas');
  const ctx            = canvas.getContext('2d');
  
  const navbar         = document.getElementById('navbar');
  const navArchive     = document.getElementById('nav-archive');
  const navWhyArchive  = document.getElementById('nav-why-archive');
  const goToWhyArchiveBtn = document.getElementById('go-to-why-archive-btn');

  /* ──────────────────────────────────────────────
     LOCAL STORAGE STATE
     ────────────────────────────────────────────── */
  // Check if recovery was completed before
  const hasCompletedRecovery = localStorage.getItem('dhanvi-archive-complete') === 'true';

  /* ──────────────────────────────────────────────
     AUTO PLAY MUSIC ON FIRST INTERACTION
     ────────────────────────────────────────────── */
  let musicStarted = false;
  let isPlaying = false;

  function initMusic() {
    if (musicStarted || !bgMusic) return;
    
    bgMusic.volume = MUSIC_VOLUME;
    bgMusic.play().then(() => {
      musicStarted = true;
      isPlaying = true;
      musicToggle.classList.add('playing');
      musicIconOff.classList.add('hidden');
      musicIconOn.classList.remove('hidden');
      console.log("Music started on first interaction");
    }).catch(err => {
      console.log("Autoplay blocked:", err);
    });

    document.removeEventListener("click", initMusic);
    document.removeEventListener("touchstart", initMusic);
  }

  document.addEventListener("click", initMusic);
  document.addEventListener("touchstart", initMusic);

  musicToggle.addEventListener('click', function (e) {
    e.stopPropagation(); // prevent double trigger with initMusic
    if (!bgMusic) return;

    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
      musicToggle.classList.remove('playing');
      musicIconOn.classList.add('hidden');
      musicIconOff.classList.remove('hidden');
    } else {
      bgMusic.play().then(function () {
        isPlaying = true;
        musicStarted = true;
        musicToggle.classList.add('playing');
        musicIconOff.classList.add('hidden');
        musicIconOn.classList.remove('hidden');
      }).catch(function () {
        console.log('Audio playback requires user interaction first.');
      });
    }
  });


  /* ──────────────────────────────────────────────
     1. PASSWORD / LOCK SCREEN
     ────────────────────────────────────────────── */
  let wrongAttempts = 0; 

  function attemptUnlock() {
    const entered = passwordInput.value.trim().toLowerCase();
    if (entered === CORRECT_PASSWORD.toLowerCase()) {
      unlockSite();
    } else {
      showError();
    }
  }

  function showError() {
    const msg = WRONG_MESSAGES[wrongAttempts % WRONG_MESSAGES.length];
    errorMsg.textContent = msg;
    errorMsg.classList.add('visible');
    passwordInput.classList.add('shake');
    wrongAttempts++;

    setTimeout(function () {
      passwordInput.classList.remove('shake');
    }, 550);

    setTimeout(function () {
      errorMsg.classList.remove('visible');
    }, 3000);
  }

  function unlockSite() {
    lockScreen.classList.add('unlocking');

    setTimeout(function () {
      lockScreen.style.display = 'none';
      if (navbar) navbar.classList.remove('hidden');
      
      // Reveal the view container
      if (viewContainer) viewContainer.classList.remove('hidden');
      
      // Update body padding
      document.body.classList.add('has-navbar');
      
      // Check if they already unlocked Why Archive previously
      if (hasCompletedRecovery) {
        unlockWhyArchiveNav();
      }

      // Show main content
      showMainContent();

    }, 800);
  }

  unlockBtn.addEventListener('click', attemptUnlock);
  passwordInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') attemptUnlock();
  });


  /* ──────────────────────────────────────────────
     NAVIGATION SYSTEM
     ────────────────────────────────────────────── */
  function showMainContent() {
    if (navArchive) navArchive.classList.add('active');
    if (navWhyArchive) navWhyArchive.classList.remove('active');
    
    if (whyArchiveSection && !whyArchiveSection.classList.contains('hidden')) {
      whyArchiveSection.style.opacity = '0';
      whyArchiveSection.style.transition = 'opacity 0.4s ease';
      setTimeout(function() {
        whyArchiveSection.classList.add('hidden');
        if (mainContent) {
          mainContent.classList.remove('hidden');
          mainContent.style.opacity = '0';
          mainContent.style.transition = 'opacity 0.5s ease';
          setTimeout(function() { mainContent.style.opacity = '1'; }, 50);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 400);
    } else {
      if (mainContent) {
        mainContent.classList.remove('hidden');
        mainContent.style.opacity = '1';
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function showWhyArchive() {
    if (navWhyArchive && navWhyArchive.classList.contains('locked')) return;
    
    if (navWhyArchive) navWhyArchive.classList.add('active');
    if (navArchive) navArchive.classList.remove('active');
    
    if (mainContent && !mainContent.classList.contains('hidden')) {
      mainContent.style.opacity = '0';
      mainContent.style.transition = 'opacity 0.4s ease';
      setTimeout(function() {
        mainContent.classList.add('hidden');
        if (whyArchiveSection) {
          whyArchiveSection.classList.remove('hidden');
          whyArchiveSection.style.opacity = '0';
          whyArchiveSection.style.transition = 'opacity 0.5s ease';
          setTimeout(function() { whyArchiveSection.style.opacity = '1'; }, 50);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Trigger animations for why archive sections if they are in view
        document.querySelectorAll('.wa-section').forEach(s => {
           const rect = s.getBoundingClientRect();
           if(rect.top < window.innerHeight) {
             s.classList.add('wa-visible');
           }
        });
      }, 400);
    } else {
      if (whyArchiveSection) {
        whyArchiveSection.classList.remove('hidden');
        whyArchiveSection.style.opacity = '1';
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function unlockWhyArchiveNav() {
    if (navWhyArchive) {
      navWhyArchive.classList.remove('locked');
      navWhyArchive.innerHTML = 'Why Archive'; // Removes the lock icon
      navWhyArchive.title = "View Supplementary Archive";
    }
    localStorage.setItem('dhanvi-archive-complete', 'true');
  }

  if (navArchive) navArchive.addEventListener('click', showMainContent);
  if (navWhyArchive) navWhyArchive.addEventListener('click', showWhyArchive);
  if (goToWhyArchiveBtn) {
    goToWhyArchiveBtn.addEventListener('click', showWhyArchive);
  }


  /* ──────────────────────────────────────────────
     2. STEP PROGRESSION (TREASURE HUNT)
     ────────────────────────────────────────────── */
  function getStepElement(stepId) {
    return document.getElementById('step-' + stepId);
  }

  function goToNextStep() {
    if (isTransitioning) return;
    if (currentStepIndex >= STEP_SEQUENCE.length - 1) return;

    isTransitioning = true;
    var currentId = STEP_SEQUENCE[currentStepIndex];
    var currentEl = getStepElement(currentId);

    currentEl.classList.add('fading-out');

    setTimeout(function () {
      currentEl.classList.remove('active', 'fading-out');
      
      currentStepIndex++;
      var nextId = STEP_SEQUENCE[currentStepIndex];
      var nextEl = getStepElement(nextId);

      nextEl.classList.add('active');
      updateProgress(nextId);
      window.scrollTo({ top: 0, behavior: 'instant' });

      // If we reach final step, unlock Why Archive!
      if (nextId === 'final') {
        unlockWhyArchiveNav();
      }

      isTransitioning = false;
    }, 480);
  }

  function updateProgress(stepId) {
    if (stepId === 'intro') {
      progressBar.classList.add('hidden');
      return;
    }

    if (progressBar.classList.contains('hidden')) {
      progressBar.classList.remove('hidden');
    }

    var fillCount = PROGRESS_MAP[stepId] || 0;

    progressDots.forEach(function (dot, i) {
      if (i < fillCount) {
        dot.classList.add('filled');
      } else {
        dot.classList.remove('filled');
      }
    });
  }

  // "Begin Recovery" button
  var beginBtn = document.getElementById('btn-begin');
  if (beginBtn) {
    beginBtn.addEventListener('click', goToNextStep);
  }

  // All "I found it" buttons
  var stepBtns = document.querySelectorAll('.step-btn');
  stepBtns.forEach(function (btn) {
    btn.addEventListener('click', goToNextStep);
  });

  // "One Last Thing" button
  if (finalRevealBtn && finalHidden) {
    finalRevealBtn.addEventListener('click', function () {
      finalHidden.classList.remove('hidden');
      finalRevealBtn.style.display = 'none';
    });
  }


  /* ──────────────────────────────────────────────
     5. FLOATING PARTICLES
     ────────────────────────────────────────────── */
  var particles = [];
  var animFrameId;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    if (!canvas) return;
    var count = window.innerWidth < 768 ? 25 : 45;

    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3 - 0.15,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? '201, 169, 110' : '212, 165, 165',
      });
    }
  }

  function drawParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.color + ', ' + p.opacity + ')';
      ctx.fill();

      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
      if (p.y < -10) p.y = canvas.height + 10;
      if (p.y > canvas.height + 10) p.y = -10;
    });

    animFrameId = requestAnimationFrame(drawParticles);
  }

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && canvas) {
    resizeCanvas();
    createParticles();
    drawParticles();

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resizeCanvas();
        createParticles();
      }, 250);
    });
  }


  /* ──────────────────────────────────────────────
     FOCUS PASSWORD INPUT ON LOAD
     ────────────────────────────────────────────── */
  setTimeout(function () {
    if (passwordInput) passwordInput.focus();
  }, 1200);


  /* ═══════════════════════════════════════════════════════════
     WHY ARCHIVE SPECIFIC LOGIC
     ═══════════════════════════════════════════════════════════ */
     
  // Scroll observer for sections
  const sections = document.querySelectorAll('.wa-section');
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('wa-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  sections.forEach(function (s) { observer.observe(s); });

  // --- REASONS ---
  let reasonIndex = 0;
  const reasonCard     = document.getElementById('reason-card');
  const reasonText     = document.getElementById('reason-text');
  const reasonCounter  = document.getElementById('reason-counter');
  const reasonTotal    = document.getElementById('reason-total');
  const reasonNextBtn  = document.getElementById('reason-next-btn');
  const reasonStatus   = document.getElementById('reason-status');

  if (reasonTotal) reasonTotal.textContent = REASONS.length;

  function showReason(index) {
    if (!reasonText) return;
    if (index >= REASONS.length) {
      reasonText.textContent = '';
      reasonStatus.textContent = 'Archive still expanding...';
      reasonStatus.style.display = 'block';
      reasonNextBtn.textContent = 'RESTART ARCHIVE';
      reasonNextBtn.dataset.restart = 'true';
      return;
    }
    reasonCard.classList.add('wa-card-exit');
    setTimeout(function () {
      reasonText.textContent = REASONS[index];
      reasonCounter.textContent = index + 1;
      reasonStatus.style.display = 'none';
      reasonCard.classList.remove('wa-card-exit');
      reasonCard.classList.add('wa-card-enter');
      setTimeout(function () {
        reasonCard.classList.remove('wa-card-enter');
      }, 500);
    }, 300);
  }

  if (reasonNextBtn) {
    showReason(0);
    reasonNextBtn.addEventListener('click', function () {
      if (reasonNextBtn.dataset.restart === 'true') {
        reasonIndex = 0;
        reasonNextBtn.textContent = 'NEXT REASON';
        reasonNextBtn.dataset.restart = 'false';
        showReason(0);
        return;
      }
      reasonIndex++;
      showReason(reasonIndex);
    });
  }

  // --- Q&A SEARCH ---
  const searchInput     = document.getElementById('qa-search-input');
  const suggestionsBox  = document.getElementById('qa-suggestions');
  const answerBox       = document.getElementById('qa-answer-box');
  const answerQ         = document.getElementById('qa-answer-q');
  const answerA         = document.getElementById('qa-answer-a');
  const qaCounter       = document.getElementById('qa-counter');
  const qaTotal         = document.getElementById('qa-total');
  const qaRandomBtn     = document.getElementById('qa-random-btn');

  let qaViewed = new Set();
  if (qaTotal) qaTotal.textContent = QA_DATA.length;

  function displayAnswer(item) {
    qaViewed.add(item.q);
    if (qaCounter) qaCounter.textContent = qaViewed.size;
    answerBox.classList.remove('wa-visible');
    setTimeout(function () {
      answerQ.textContent = item.q;
      answerA.textContent = item.a;
      answerBox.classList.add('wa-visible');
    }, 200);
    searchInput.value = '';
    suggestionsBox.innerHTML = '';
    suggestionsBox.classList.remove('wa-show');
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const val = searchInput.value.trim().toLowerCase();
      if (val.length < 2) {
        suggestionsBox.innerHTML = '';
        suggestionsBox.classList.remove('wa-show');
        return;
      }
      const matches = QA_DATA.filter(function (item) {
        return item.q.toLowerCase().includes(val);
      }).slice(0, 8);
      if (matches.length === 0) {
        suggestionsBox.innerHTML = '<div class="qa-suggestion-item qa-no-match">No matching questions found</div>';
        suggestionsBox.classList.add('wa-show');
        return;
      }
      suggestionsBox.innerHTML = '';
      matches.forEach(function (item) {
        const div = document.createElement('div');
        div.className = 'qa-suggestion-item';
        div.textContent = item.q;
        div.addEventListener('click', function () { displayAnswer(item); });
        suggestionsBox.appendChild(div);
      });
      suggestionsBox.classList.add('wa-show');
    });

    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const val = searchInput.value.trim().toLowerCase();
        const match = QA_DATA.find(function (item) { return item.q.toLowerCase().includes(val); });
        if (match) displayAnswer(match);
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.qa-search-wrapper') && suggestionsBox) {
        suggestionsBox.classList.remove('wa-show');
      }
    });
  }

  if (qaRandomBtn) {
    let qaRandomIndex = 0;
    const qaShuffled = QA_DATA.slice().sort(function () { return Math.random() - 0.5; });
    qaRandomBtn.addEventListener('click', function () {
      const item = qaShuffled[qaRandomIndex % qaShuffled.length];
      qaRandomIndex++;
      displayAnswer(item);
    });
  }

  const suggestedContainer = document.getElementById('qa-suggested-list');
  if (suggestedContainer) {
    const initial = QA_DATA.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 6);
    initial.forEach(function (item) {
      const btn = document.createElement('button');
      btn.className = 'qa-suggested-tag';
      btn.textContent = item.q;
      btn.addEventListener('click', function () { displayAnswer(item); });
      suggestedContainer.appendChild(btn);
    });
  }

  // --- OBSERVATIONS ---
  let obsIndex = 0;
  const obsText      = document.getElementById('obs-text');
  const obsCard      = document.getElementById('obs-card');
  const obsCounter   = document.getElementById('obs-counter');
  const obsTotal     = document.getElementById('obs-total');
  const obsNextBtn   = document.getElementById('obs-next-btn');
  const obsStatus    = document.getElementById('obs-status');

  if (obsTotal) obsTotal.textContent = OBSERVATIONS.length;

  function showObservation(index) {
    if (!obsText) return;
    if (index >= OBSERVATIONS.length) {
      obsText.textContent = '';
      obsStatus.textContent = 'End of current log. Observations ongoing.';
      obsStatus.style.display = 'block';
      obsNextBtn.textContent = 'RESTART LOG';
      obsNextBtn.dataset.restart = 'true';
      return;
    }
    obsCard.classList.add('wa-card-exit');
    setTimeout(function () {
      obsText.textContent = OBSERVATIONS[index];
      obsCounter.textContent = index + 1;
      obsStatus.style.display = 'none';
      obsCard.classList.remove('wa-card-exit');
      obsCard.classList.add('wa-card-enter');
      setTimeout(function () {
        obsCard.classList.remove('wa-card-enter');
      }, 500);
    }, 300);
  }

  if (obsNextBtn) {
    showObservation(0);
    obsNextBtn.addEventListener('click', function () {
      if (obsNextBtn.dataset.restart === 'true') {
        obsIndex = 0;
        obsNextBtn.textContent = 'NEXT OBSERVATION';
        obsNextBtn.dataset.restart = 'false';
        showObservation(0);
        return;
      }
      obsIndex++;
      showObservation(obsIndex);
    });
  }

})();

/* =========================================
   HONEY ♡ EXTRA ANIMATION PACK
   ========================================= */

/* 1. MAGICAL AURORA BACKGROUND */

body::before {
  content: "";
  position: fixed;
  inset: -50%;
  z-index: -2;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 20% 30%, #a875d833, transparent 40%),
    radial-gradient(ellipse at 80% 20%, #f4a6c122, transparent 40%),
    radial-gradient(ellipse at 50% 80%, #641b3233, transparent 45%);
  animation: auroraMove 18s ease-in-out infinite alternate;
}

@keyframes auroraMove {
  0% { transform: translate(-4%, -2%) rotate(0deg) scale(1); }
  50% { transform: translate(3%, 4%) rotate(8deg) scale(1.1); }
  100% { transform: translate(-2%, 3%) rotate(-7deg) scale(1.05); }
}

/* 2. FLOATING ROSE PETALS */

.rose-petal {
  position: fixed;
  top: -40px;
  z-index: 5;
  pointer-events: none;
  color: #f4a6c1;
  animation: roseFall linear forwards;
  filter: drop-shadow(0 0 7px #f4a6c188);
}

@keyframes roseFall {
  0% { transform: translate3d(0,-5vh,0) rotate(0deg); opacity: 0; }
  15% { opacity: .9; }
  50% { transform: translate3d(70px,50vh,0) rotate(220deg); }
  100% { transform: translate3d(-50px,110vh,0) rotate(600deg); opacity: 0; }
}

/* 3. HEARTBEAT GLOW */

.heartbeat-glow {
  animation: heartbeatGlow 2s ease-in-out infinite;
}

@keyframes heartbeatGlow {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 3px #f4a6c1); }
  15% { transform: scale(1.08); filter: drop-shadow(0 0 15px #f4a6c1); }
  30% { transform: scale(1); }
  45% { transform: scale(1.05); }
}

/* 4. FLOATING MAGIC ORBS */

.magic-orb {
  position: fixed;
  width: var(--orb-size, 12px);
  height: var(--orb-size, 12px);
  border-radius: 50%;
  background: radial-gradient(circle, #fff4d6, #e9c98766 55%, transparent 75%);
  box-shadow: 0 0 20px #e9c98788;
  pointer-events: none;
  z-index: 2;
  animation: orbFloat var(--duration, 8s) ease-in-out infinite alternate;
}

@keyframes orbFloat {
  0% { transform: translate(0,0) scale(.7); opacity: .3; }
  50% { transform: translate(35px,-55px) scale(1.3); opacity: 1; }
  100% { transform: translate(-25px,-100px) scale(.8); opacity: .5; }
}

/* 5. CINEMATIC TEXT REVEAL */

.cinematic-text {
  animation: cinematicText 1.5s cubic-bezier(.2,.8,.2,1) both;
}

@keyframes cinematicText {
  from { opacity: 0; transform: translateY(35px) scale(.94); filter: blur(10px); }
  to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}

/* 6. SHIMMERING BUTTONS */

button, .btn {
  position: relative;
  overflow: hidden;
  transition: transform .35s ease, box-shadow .35s ease;
}

button::after, .btn::after {
  content: "";
  position: absolute;
  top: -100%;
  left: -120%;
  width: 65%;
  height: 300%;
  background: linear-gradient(90deg, transparent, #ffffff55, transparent);
  transform: rotate(25deg);
  transition: left .8s ease;
  pointer-events: none;
}

button:hover::after, .btn:hover::after {
  left: 150%;
}

button:hover, .btn:hover {
  transform: translateY(-4px) scale(1.025);
  box-shadow: 0 10px 30px #a875d844;
}

/* 7. 3D PHOTO TILT */

.photo, .polaroid {
  transform-style: preserve-3d;
  transition: transform .6s cubic-bezier(.2,.8,.2,1),
              box-shadow .6s ease;
}

.photo:hover, .polaroid:hover {
  transform: perspective(900px) rotateY(-7deg) rotateX(5deg) scale(1.04);
  box-shadow: 0 25px 55px #17152f88;
}

/* 8. GIFT BOX SHAKE */

.gift:hover {
  animation: giftShake .65s ease;
}

@keyframes giftShake {
  0%, 100% { transform: rotate(0); }
  20% { transform: rotate(-7deg) scale(1.04); }
  40% { transform: rotate(7deg) scale(1.04); }
  60% { transform: rotate(-4deg); }
  80% { transform: rotate(4deg); }
}

/* 9. CONSTELLATION TWINKLE */

.constellation-star {
  animation: constellationTwinkle 2.5s ease-in-out infinite alternate;
}

@keyframes constellationTwinkle {
  from { opacity: .35; filter: drop-shadow(0 0 2px #e9c987); }
  to { opacity: 1; filter: drop-shadow(0 0 12px #e9c987); }
}

/* 10. MAGIC PORTAL */

.magic-portal {
  border-radius: 50%;
  animation: portalPulse 4s ease-in-out infinite;
  box-shadow: 0 0 20px #a875d866, 0 0 60px #f4a6c144,
              inset 0 0 30px #a875d855;
}

@keyframes portalPulse {
  0%, 100% { transform: scale(1); filter: hue-rotate(0deg); }
  50% { transform: scale(1.07); filter: hue-rotate(20deg); }
}

/* 11. MUSIC NOTE FLOAT */

.music-note {
  position: absolute;
  pointer-events: none;
  color: #e9c987;
  animation: musicNoteFloat 2.5s ease-out forwards;
}

@keyframes musicNoteFloat {
  from { opacity: 0; transform: translateY(15px) rotate(-15deg) scale(.6); }
  20% { opacity: 1; }
  to { opacity: 0; transform: translateY(-90px) rotate(20deg) scale(1.2); }
}

/* 12. FINAL MESSAGE GLOW */

.final-message {
  animation: finalMessageGlow 3s ease-in-out infinite alternate;
}

@keyframes finalMessageGlow {
  from { text-shadow: 0 0 8px #f4a6c155; }
  to { text-shadow: 0 0 25px #f4a6c1aa, 0 0 50px #a875d866; }
}

/* 13. PAGE TRANSITION BLUR */

.page-enter {
  animation: pageEnter .85s cubic-bezier(.16,1,.3,1) both;
}

@keyframes pageEnter {
  from { opacity: 0; transform: translateY(25px) scale(.97); filter: blur(8px); }
  to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}

/* 14. FLOATING BUTTERFLY WINGS */

.magic-butterfly {
  display: inline-block;
  animation: butterflyWings .35s ease-in-out infinite alternate,
             butterflyDrift 12s linear forwards;
}

@keyframes butterflyWings {
  from { transform: scaleX(.8) rotate(-5deg); }
  to { transform: scaleX(1.1) rotate(5deg); }
}

@keyframes butterflyDrift {
  0% { translate: -10vw 0; }
  50% { translate: 45vw -50px; }
  100% { translate: 110vw 20px; }
}

/* 15. ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}

class MessageCountdownTimer extends HTMLSpanElement {
  constructor() {
    super();
  let raw = this.dataset.duration || "900";
  let duration;

  // Parse MM:SS or seconds
  if (typeof raw === "string" && raw.includes(":")) {
    let parts = raw.split(":");
    duration = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  } else {
    duration = parseInt(raw, 10);
  }

  this.duration = duration;
  this.remaining = this.duration;
  this.timer = null;
}

  connectedCallback() {
    this.startCountdown();
  }

  startCountdown() {
    this.timer = setInterval(() => {
      let minutes = Math.floor(this.remaining / 60);
      let seconds = this.remaining % 60;

      minutes = minutes < 10 ? "0" + minutes : minutes;
      seconds = seconds < 10 ? "0" + seconds : seconds;

      this.textContent = `${minutes}:${seconds}`;

      if (--this.remaining < 0) {
        this.remaining = this.duration; // reset when finished
      }
    }, 1000);
  }

  disconnectedCallback() {
    if (this.timer) clearInterval(this.timer);
  }
}

customElements.define("message-countdown-timer", MessageCountdownTimer, { extends: "span" });
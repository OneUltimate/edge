var mainBtn = document.getElementById("mainBtn");
var modeBtn = document.getElementById("modeBtn");
var h = document.querySelector("h1");

mainBtn.onclick = function() {
  type("Edge — будущее веба", h, 70);
};

function type(text, el, speed) {
  el.textContent = "";
  var i = 0;

  function write() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(write, speed);
    }
  }

  write();
}

modeBtn.onclick = function() {
  document.body.classList.toggle("dark");
  modeBtn.classList.toggle("active");
};

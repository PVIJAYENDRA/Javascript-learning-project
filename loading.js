const tittleRes = document.getElementById("tittleRes");
tittleRes.textContent = "NENU JAVASCRIPT NERCHUKUNTUNANU";
const titles = [
  "నేను జావాస్క్రిప్ట్ నేర్చుకుంటున్నాను",
  "नेनु जावास्क्रिप्ट नेरचुकुंटुनानु",
];

let count = 0;
const timerId = setInterval(function () {
  if (count < titles.length) {
    tittleRes.textContent = titles[count];
    count++;
  } else {
    clearInterval(timerId);
    window.location.href = "home.html";
  }
}, 2000);

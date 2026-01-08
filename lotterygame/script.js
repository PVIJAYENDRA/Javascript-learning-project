const pickNumberBtn = document.getElementById("pickNumberBtn");
const reslut = document.getElementById("result");
const lotterySheetConatiner = document.getElementById(
  "lottery-sheet-container"
);

const tick = new Audio("tap.wav");
const completedSound = new Audio("winning.wav");

const gifts = [
  "₹100 ash",
  "Toy Car",
  "Chocolate Box",
  "₹500 cash",
  "Smartphone Cover",
  "Book",
  "Headphones",
  "₹50 Cash",
  "Gift Voucher",
  "Watch",
  "Teddy Bear",
  "Bluetooth Speaker",
  "Movie Ticket",
  "₹200 Cash",
  "Puzzle Game",
  "Perfume",
  "Sunglasses",
  "₹1000 Cash",
  "Board Game",
  "Fitness Band",
  "Digital Clock",
  "Lamp",
  "Shopping Voucher",
  "Laptop Bag",
  "Wireless Mouse",
  "Travel Mug",
  "Notebook Set",
  "Gaming Mousepad",
  "₹250 cash",
  "Keychain",
  "Water Bottle",
  "Portable Charger",
  "Desk Organizer",
  "Cooking Set",
  "Action Figure",
  "₹300 Cash",
  "Travel Pillow",
  "Mini Backpack",
  "Personalized Mug",
  "Gaming Controller",
  "Camera Strap",
  "Toy Robot",
  "₹750 Cash",
  "Sports Equipment",
  "Pen Set",
  "Bluetooth Earbuds",
  "Digital Photo Frame",
  "Wallet",
  "Backpack",
  "Gift Hamper",
];

pickNumberBtn.addEventListener("click", function () {
  for (let i = 1; i <= 50; i++) {
    document.getElementById(i).classList.remove("winningBox");
  }
  reslut.textContent = "Please wait..";
  // setTimeout(function () {
  //   let randomNum = Math.random() * 50;
  //   let drawnNumber = Math.floor(randomNum) + 1;
  //   const giftWon = gifts[drawnNumber - 1];
  //   reslut.textContent = `You have got ${drawnNumber}, you won ${giftWon}`;
  //   document.getElementById(drawnNumber).classList.add("winningBox");
  // }, 5000);

  let secondsCount = 0;
  const intervalId = setInterval(function () {
    tick.pause();
    tick.currentTime = 0;
    tick.play();
    secondsCount = secondsCount + 1;
    const randomBox = Math.floor(Math.random() * 50 + 1);
    for (let i = 1; i <= 50; i++) {
      if (i == randomBox) {
        document.getElementById(i).classList.add("highletedBox");
      } else {
        document.getElementById(i).classList.remove("highletedBox");
      }
    }
    if (secondsCount === 5) {
      let randomNum = Math.random() * 50;
      let drawnNumber = Math.floor(randomNum) + 1;
      const giftWon = gifts[drawnNumber - 1];
      reslut.textContent = `You have got ${drawnNumber}, you won ${giftWon}`;
      document.getElementById(randomBox).classList.remove("highletedBox");
      document.getElementById(drawnNumber).classList.add("winningBox");
      completedSound.pause();
      completedSound.currentTime = 0;
      completedSound.play();
      clearInterval(intervalId);
    }
  }, 1000);
});

gifts.forEach(function (value, i) {
  const boxElement = `<div class="box" id = "${i + 1}">${
    i + 1
  }. ${value}</div>`;
  console.log(boxElement);
  lotterySheetConatiner.insertAdjacentHTML("Beforeend", boxElement); //
});

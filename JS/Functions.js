// ----------Slider------------
let index = 0;
let slides = document.querySelector(`.slides`);
let total = slides.children.length;
// let dots = document.querySelector(`.dots`);
// let dotsTotal = dots.children.length;

// function activeDot() {
//   for (let i = 0; i < dotsTotal; i++) {
//     if (true) {
//       dots.children[i].style.transform = `scale(1)`;
//       dots.children[i].style.color = `rgba(0, 0, 0, 0.3)`;
//     };
//     if (true) {
//       dots.children[index].style.transform = `scale(2)`;
//       dots.children[index].style.color = `rgba(0, 0, 0, 1)`;
//     };
//   };
// };
function autoPlay() {
  return setInterval(() => {
    index++;
    if (index >= total) index = 0;
    slides.style.transform = `translateX(-${index * 100}%)`;
  }, 3500);
}
let auto = autoPlay();
// activeDot();
document.getElementById(`next`).onclick = function () {
  index++;
  if (index >= total) index = 0;
  slides.style.transform = `translateX(-${index * 100}%)`;
  clearInterval(auto);
  auto = autoPlay();
  //   activeDot();
};
document.getElementById(`prev`).onclick = function () {
  index--;
  if (index < 0) index = total - 1;
  slides.style.transform = `translateX(-${index * 100}%)`;
  clearInterval(auto);
  auto = autoPlay();
  //   activeDot();
};

document.querySelector(`.slider`).addEventListener(`mouseover`, () => {
  clearInterval(auto);
});
document.querySelector(`.slider`).addEventListener(`mouseleave`, () => {
  auto = autoPlay();
});
// ----------Slider end------------
// ----- popup-img -----
let gallareImgs = document.querySelectorAll(`#gallery .imgs .img img`);
let popup = document.getElementById(`popup`);
let popupImg = document.getElementById(`popup-img`);
let closeBtn = document.getElementById(`g-close`);
let prevBtn = document.getElementById(`g-prev`);
let nextBtn = document.getElementById(`g-next`);
let currentIndex = 0;

gallareImgs.forEach((img,index) =>{
  img.onclick = () =>{
    currentIndex = index
    popup.style.display = `flex`;
    popupImg.src = gallareImgs[currentIndex].src;
  };
});
closeBtn.onclick = () =>{
  popup.style.display = `none`;
};
prevBtn.onclick = () =>{
  currentIndex--;
  if (currentIndex < 0){
    currentIndex = gallareImgs.length - 1
  };
  popupImg.src = gallareImgs[currentIndex].src;
};
nextBtn.onclick = () =>{
  currentIndex++;
  if (currentIndex >= gallareImgs.length){
    currentIndex = 0
  };
  popupImg.src = gallareImgs[currentIndex].src;
};
popup.onclick = (w) =>{
  if (w.target === popup){
    popup.style.display = `none`;
  }
}
// ----- popup-img-end -----
// ----- form-validation -----
function validation(w) {
  w.preventDefault();

  let name = document.getElementById(`name`).value;
  let email = document.getElementById(`email`).value;
  let subject = document.getElementById(`subject`).value;
  let message = document.getElementById(`message`).value;

  let nameValid = document.getElementById(`name-valid`);
  let emailValid = document.getElementById(`email-valid`);
  let subjectValid = document.getElementById(`subject-valid`);
  let messageValid = document.getElementById(`message-valid`);

  let state = `false`;

  if (name.length < 3 || name.length > 15) {
    nameValid.innerHTML = `"Name should be more than 3 letters an less than 15 letters"`;
    state = `false`;
  }
  if (email.indexOf(`@`) == -1 || email.indexOf(`.`) == -1) {
    // alert(`Email Address Must contain "@" and "."`);
    emailValid.innerHTML = `Email Address Must contain "@" and "."`;
    state = `false`;
  }
  if (message.length > 100) {
    messageValid.innerHTML = `"message should be less than 100 letter"`;
    state = `false`;
  }
  if (name === ``) {
    nameValid.innerHTML = `"Please Inter Your Name"`;
    state = `false`;
  }
  if (email === ``) {
    emailValid.innerHTML = `"Inter a valid Email"`;
    state = `false`;
  }
  if (subject === ``) {
    subjectValid.innerHTML = `"Inter a Subject"`;
    state = `false`;
  }
  if (message === ``) {
    messageValid.innerHTML = `"Inter a Message"`;
    state = `false`;
  }
  if (state == `false`) {
    return false;
  }
  return true;
}

let formValid = document.getElementById(`form`);
formValid.addEventListener(`submit`, validation);
//----- form-validation-end -----

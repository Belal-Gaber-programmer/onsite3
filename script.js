var carouselItems = document.querySelectorAll(".carousel-item")
var currentSlide = 0

function showSlide(i) {
  if (i < 0) {
    i = carouselItems.length - 1
  }
  if (i >= carouselItems.length) {
    i = 0
  }

  for (var k = 0; k < carouselItems.length; k++) {
    carouselItems[k].style.display = "none"
  }

  carouselItems[i].style.display = "flex"
  currentSlide = i
}

showSlide(0)

var leftBtn = document.querySelector(".btn-left")
if (leftBtn) {
  leftBtn.onclick = function() {
    showSlide(currentSlide - 1)
  }
}

var rightBtn = document.querySelector(".btn-right")
if (rightBtn) {
  rightBtn.onclick = function() {
    showSlide(currentSlide + 1)
  }
}


var galleryImgs = document.querySelectorAll(".gallery-item img")
var imgModal = document.createElement("div")
imgModal.style.position = "fixed"
imgModal.style.top = 0
imgModal.style.left = 0
imgModal.style.width = "100%"
imgModal.style.height = "100%"
imgModal.style.backgroundColor = "rgba(0,0,0,0.9)"
imgModal.style.display = "none"
imgModal.style.justifyContent = "center"
imgModal.style.alignItems = "center"
imgModal.style.zIndex = 999

var imgBox = document.createElement("img")
imgBox.style.maxWidth = "90%"
imgBox.style.maxHeight = "90%"

var closeBtn = document.createElement("button")
closeBtn.textContent = "X"
closeBtn.style.position = "absolute"
closeBtn.style.top = "25px"
closeBtn.style.right = "25px"
closeBtn.style.color = "white"
closeBtn.style.fontSize = "28px"
closeBtn.style.background = "none"
closeBtn.style.border = "none"
closeBtn.style.cursor = "pointer"

imgModal.appendChild(imgBox)
imgModal.appendChild(closeBtn)
document.body.appendChild(imgModal)

for (var z = 0; z < galleryImgs.length; z++) {
  galleryImgs[z].onclick = function() {
    imgBox.src = this.src
    imgModal.style.display = "flex"
  }
}

closeBtn.onclick = function() {
  imgModal.style.display = "none"
}

imgModal.onclick = function(e) {
  if (e.target === imgModal) {
    imgModal.style.display = "none"
  }
}


var contactForm = document.querySelector(".footer-form")

if (contactForm) {
  contactForm.onsubmit = function(e) {
    e.preventDefault()

    var fullName = contactForm.querySelector("input[name='fullname']").value.trim()
    var email = contactForm.querySelector("input[name='emailaddr']").value.trim()
    var subj = contactForm.querySelector("input[name='subj']").value.trim()
    var msg = contactForm.querySelector("textarea[name='msg']").value.trim()

    if (fullName.length < 3 || fullName.length > 15) {
      alert("name must be between 3 and 15 letters")
      return
    }

    if (email.indexOf("@") == -1) {
      alert("type a correct email")
      return
    }

    if (subj.length > 0 && subj.length < 3) {
      alert("subject too small")
      return
    }

    if (msg.length == 0) {
      alert("write your message")
      return
    }

    alert("Message sent")
    contactForm.reset()
  }
}

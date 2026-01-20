var allKeys = document.querySelectorAll(".key");

function playSound(noteName) {

    var sound = new Audio("sounds/" + noteName + ".mp3");

    sound.play();
}

for (var i = 0; i < allKeys.length; i++) {

    allKeys[i].addEventListener("click", function () {

        var note = this.getAttribute("data-note");

        playSound(note);

        this.classList.add("active");

        var currentKey = this;

        setTimeout(function () {
            currentKey.classList.remove("active");
        }, 150);
    });
}

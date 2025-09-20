let homescore = 0
let guestscore = 0

let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")

function homeScoreone() {
    homescore += 1
    homeScoreEl.textContent = homescore
}

function homeScoretwo() {
    homescore += 2
    homeScoreEl.textContent = homescore
}

function homeScorethree() {
    homescore += 3
    homeScoreEl.textContent = homescore
}

function guestScoreone() {
    guestscore += 1
    guestScoreEl.textContent = guestscore
}

function guestScoretwo() {
    guestscore += 2
    guestScoreEl.textContent = guestscore
}

function guestScorethree() {
    guestscore += 3
    guestScoreEl.textContent = guestscore
}   
let homeLog = document.getElementById("home-log")
let guestLog = document.getElementById("guest-log")
homeScore = 0
guestScore = 0

function homeOne() {
    homeScore = homeScore + 1
    homeLog.textContent = homeScore
}

function homeTwo() {
    homeScore = homeScore + 2
    homeLog.textContent = homeScore
}

function homeThree() {
    homeScore = homeScore + 3
    homeLog.textContent = homeScore
}

function guestOne() {
    guestScore = guestScore + 1
    guestLog.textContent = guestScore
}

function guestTwo() {
    guestScore = guestScore + 2
    guestLog.textContent = guestScore
}

function guestThree() {
    guestScore = guestScore + 3
    guestLog.textContent = guestScore
}


let homeScr = document.getElementById("home-scr")
let guestScr = document.getElementById("guest-scr")

let homeCount = 0
let guestCount = 0

function add1home () {
    homeCount += 1
    homeScr.textContent = homeCount
}

function add2home () {
    homeCount += 2
    homeScr.textContent = homeCount
}

function add3home () {
    homeCount += 3
    homeScr.textContent = homeCount
}

function add1guest () {
    guestCount += 1
    guestScr.textContent = guestCount
}

function add2guest () {
    guestCount += 2
    guestScr.textContent = guestCount
}

function add3guest () {
    guestCount += 3
    guestScr.textContent = guestCount
}

function newGame () {
    homeCount = 0
    guestCount = 0
    homeScr.textContent = homeCount
    guestScr.textContent = guestCount
    homeScr.style.textDecoration = 'none'
    guestScr.style.textDecoration = 'none'
}

function leader () {
    if (homeCount > guestCount) {
        homeScr.style.textDecoration = 'underline'
    } else if (guestCount > homeCount) {
        guestScr.style.textDecoration = 'underline'
    } else {
        homeScr.style.textDecoration = 'none'
        guestScr.style.textDecoration = 'none'
    }
}
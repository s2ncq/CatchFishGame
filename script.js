const throwButton = document.getElementById('throw-button')
const hook = document.getElementById('hook')
const waters = document.getElementById('waters')
const resultBox = document.getElementById('result-box')
const message = document.getElementById('message')
const scoreboard = document.getElementById('scoreboard')
const FISH_COUNT = 100
const colors = [
        '#FFD700', 
        '#FF1744', 
        '#2979FF',
        '#00E676', 
        '#D500F9', 
        '#FF9100', 
        '#F50057', 
        '#00BCD4', 
        '#FFEA00', 
    ];
    const fishNames = [
    'Окунь', 'Карась', 'Плотва', 'Лещ', 'Линь',
    'Королевский окунь', 'Золотая рыбка', 'Сапфировая рыба',
    'Дракон', 'Феникс', 'Левиафан', 'Нептун', 'Семён'
];
let resultBoxTimeout = null
setInterval(() => {
    randomFishes = randomElements(fishArray, Math.round(fishArray.length / 4))
    for (let fish of randomFishes) {
        moveFish(fish)
    }
}, 15500) 
setInterval(() => {
    replenishFish()
}, 30000);
hookPos = 0
hookDepth = 5
right = true
goingDown = false
hasThrown = false
let score = 0
let fishArray = []
spawnFish()
function syncButtonText() {
    throwButton.innerText = hasThrown ? 'Вытянуть' : 'Забросить крючок'
}
throwButton.addEventListener('click', () => {
    if (!hasThrown) {
        hasThrown = true
        goingDown = true
        hookDepth = 5;
    } else {
        hasThrown = false
        goingDown = false
        checkCatch()
    }
    syncButtonText()
})

function hookMotion() {
 if (!hasThrown) {
        hookPos = right ? hookPos+5 : hookPos-5
        if (hookPos >= 1900) right = false
        if (hookPos <= 0) right = true
        hook.style.left = `${hookPos}px`
        hookDepth = 5
        hook.style.marginTop = `${hookDepth}px`
    } else {
         if (goingDown) {
            hookDepth += 20;
            if (hookDepth >= 1000) {
                goingDown = false; 
            }
        } else {
            hookDepth -= 20;
            if (hookDepth <= 5) {
                goingDown = true; 
                hookDepth = 5;
            }
        }
        hook.style.marginTop = `${hookDepth}px`
    }
}

function replenishFish() {
    if (fishArray.length < Math.round(FISH_COUNT / 4)) {
        console.log("Refreshing fish...")
        for (let i = 0; i < FISH_COUNT - fishArray.length; i++) {
            console.log('New fish added')
            addFish()
        }
    } else {
        console.log(`Fish left: ${fishArray.length}`)
    }
}

function checkCatch() {
    let caughtIndex = -1;
    for (let i = 0; i < fishArray.length; i++) {
        const fish = fishArray[i]
        const dx = Math.abs(fish.pos.x - hookPos)
        const dy = Math.abs(fish.pos.y - hookDepth)
        if (dx < 30 && dy < 30) {
            caughtIndex = i
            break
        }
    }

    if (caughtIndex !== -1) {
        const fish = fishArray[caughtIndex]
        fish.element.remove();
        fishArray.splice(caughtIndex,1)
        showCatch(fish)
    } else {
        showMiss()
    }
}

function showCatch(fish) {
    const rarityNames = {
        "common": "обычной",
        "rare": "редкой",
        "extra_rare": "крайне редкой",
        "exotic": "экзотической",
        "red_book": "краснокнижной"
    };
    
    const rarityDisplay = rarityNames[fish.rarity] || fish.rarity;
    resultBox.style.opacity = 1
    message.innerText = `Поймано: 🐠 Рыбка "${fish.name}", ${rarityDisplay} редкости. Очков прибавлено: ${fish.cost}`
    if (resultBoxTimeout != null) {
        clearTimeout(resultBoxTimeout)
    }
    resultBoxTimeout = setTimeout(() => {
        resultBox.style.opacity = 0
    }, 5000);
    score+=fish.cost
    updateScoreboard()
}
function updateScoreboard() {
    scoreboard.innerText = `Всего очков: ${score}`
}

function showMiss() {
    resultBox.style.opacity = 1
    message.innerText = `Ничего не поймано! Крючок возвращается обратно.`
    if (resultBoxTimeout != null) {
        clearTimeout(resultBoxTimeout)
    }
    resultBoxTimeout = setTimeout(() => {
        resultBox.style.opacity = 0
    }, 1500);
}

function spawnFish() {
    for (let i = 0; i < FISH_COUNT; i++) {
        newFish = document.createElement('div')
        newFish.className = 'fish'
        randomColor = randomElement(colors)
        newFish.style.backgroundColor = randomColor
        randomWidth = randomNumber(45) + 10
        randomHeight = randomNumber(30) + 10
        fishX = randomNumber(1850)
        fishY = randomNumber(970) + 20
        newFish.style.left = `${fishX}px`
        newFish.style.width = `${randomWidth}px`
        newFish.style.height = `${randomHeight}px`
        newFish.style.marginTop = `${fishY}px`
        newFish.style.borderRadius = randBool() ? "10px 0px 0px 10px" : "0px 10px 10px 0px"
        waters.appendChild(newFish)
        let fishRarity = defineRarity(fishY)
        let fishCost = defineCost(fishRarity)
        let fish = {
                element: newFish,
                name: randomElement(fishNames),
                rarity: fishRarity,
                cost: fishCost,
                color: randomColor,
                pos: {x: fishX,y:fishY}
            }
        fishArray.push(fish)
    }
}


function addFish() {
    newFish = document.createElement('div')
        newFish.className = 'fish'
        randomColor = randomElement(colors)
        newFish.style.backgroundColor = randomColor
        randomWidth = randomNumber(45) + 10
        randomHeight = randomNumber(30) + 10
        fishX = randomNumber(1850)
        fishY = randomNumber(970) + 20
        newFish.style.left = `${fishX}px`
        newFish.style.width = `${randomWidth}px`
        newFish.style.height = `${randomHeight}px`
        newFish.style.marginTop = `${fishY}px`
        newFish.style.borderRadius = randBool() ? "10px 0px 0px 10px" : "0px 10px 10px 0px"
        waters.appendChild(newFish)
        let fishRarity = defineRarity(fishY)
        let fishCost = defineCost(fishRarity)
        let fish = {
                element: newFish,
                name: randomElement(fishNames),
                rarity: fishRarity,
                cost: fishCost,
                color: randomColor,
                pos: {x: fishX,y:fishY}
            }
        fishArray.push(fish)
}

function moveFish(fish) {
    if (fish === null) {
        console.log("FISH IS NULL")
    }
    fishX = randomNumber(1850)
    fishY = randomNumber(970) + 20
    fish.pos = {x: fishX, y: fishY}
    fish.element.style.left = `${fishX}px`
    fish.element.style.marginTop = `${fishY}px`
    fish.element.style.borderRadius = randBool() ? "10px 0px 0px 10px" : "0px 10px 10px 0px"
    fish.rarity = defineRarity(fishY)
    fish.cost = defineCost(fish.rarity)
}

function randomElements(array, count) {
    let elements = []
    for (let i = 0; i < count; i++) {
        elements.push(randomElement(array))
    }
    return elements
}

function randBool() {
    return Math.random() < 0.5;
}


function defineRarity(y) {
    if (y < 250) {
        return "common"
    } else if (y >= 250 && y < 500) {
        return "rare"
    } else if (y >= 500 && y < 800) {
        return "extra_rare"
    } else if (y >= 800 && y < 900) {
        return "exotic"
    } else if (y >= 900) {
        return "red_book"
    }
}

function defineCost(rarity) {
    return {"common":5,"rare":25,"extra_rare":100,"exotic":1000,"red_book":25000}[rarity]
}

function randomElement(array) {
    return array[Math.floor(Math.random() * array.length)]
}
function randomNumber(limit) {
    return Math.floor(Math.random() * limit)
}

hookInterval = setInterval(hookMotion,60)



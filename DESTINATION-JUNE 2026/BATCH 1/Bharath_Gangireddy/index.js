// let root = document.getElementById('root')
// let buttonCard = document.getElementById('buttonCard')

// 
// console.log(carButton)
// console.log("1323")
// buttonCard.appendChild(carButton)
// root.appendChild(buttonCard)

let rateCard = document.getElementById('rateCard')

let EstimatedCard = document.getElementById('EstimatedCard')

let buttonCard = document.getElementById('buttonCard')
let carButton = document.getElementById('carButton')
carButton.addEventListener('click' , () => {
    rateCard.classList.remove('carRateCard')
    rateCard.classList.add('buttonclickCarRateCard')
    EstimatedCard.classList.remove('EstimatedCard')
    EstimatedCard.classList.add('EstimatedCardChage')
})

console.log(buttonCard)
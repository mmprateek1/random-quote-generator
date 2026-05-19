const quotes=[
    "You dont have to be great to start, but you have to start to be great.",
    "Small steps every day become big results tomorrow.",
    "Discipline will take you places motivation cannot.",
    "Dreams work only when you do",
    "Growth begins where comfort ends.",
    "Your future is created by what you do today.",
    "success is built in the moments no one sees",
    "Be stronger than your excuses.",
    "Some chapters hurt, but they still teach",
    "Do it scared, but do it anyway.",
    "Progress is progress, no matter how small.",
    "Make yourself proud",
    "The comeback is always stronger than the setback.",
    "dont stop until you reach your goal"
]
const usedIndexes=new Set();
const quoteElement=document.getElementById("quote");



function generateQuote(){
    if(usedIndexes.size>=quotes.length){
        usedIndexes.clear()
    }

    while(true){
    const randomIdx= Math.floor(Math.random()*quotes.length)
    if(usedIndexes.has(randomIdx)) continue

    const quote = quotes[randomIdx]
    quoteElement.innerHTML=quote
    usedIndexes.add(randomIdx)
    break

    }
    

}
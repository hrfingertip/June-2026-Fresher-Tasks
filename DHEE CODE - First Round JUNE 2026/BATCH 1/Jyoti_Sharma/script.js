const description=document.querySelector('js-description')
const amount=document.querySelector('js-amount')
const category=document.querySelector('js-category')
const date=document.querySelector('js-date')



const  CATEGORIES=[
    {id:'food', name:'Food', color:'red'},
    {id:'transport', name:'Transport', color:'red'},
    {id:'bills', name:'Bills', color:'red'},
    {id:'Shooping', name:'Shooping', color:'red'},
    {id:'Entertainment', name:'Entertainment', color:'red'},

];

const INITIAL_EXPENSES=[
    {id:1, description:"Gorceries", amount:245, category:"Food", date:"2026-02-2"},
    {id:2, description:"Gorceries", amount:245, category:"Food", date:"2026-02-2"},
    {id:3, description:"Gorceries", amount:245, category:"Food", date:"2026-02-2"},
    {id:4, description:"Gorceries", amount:245, category:"Food", date:"2026-02-2"},
]


function addExpence(){
    innerHTML.value='';
    if(description.value!=undefined){
        innerHTML+=`<div> <span>${INITIAL_EXPENSES.description}<span> <span>${INITIAL_EXPENSES.amount}<span> <span>${INITIAL_EXPENSES.category}<span> <span>${INITIAL_EXPENSES.date}<span></div>`;
    }
}
addExpence()

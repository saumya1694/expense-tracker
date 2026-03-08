const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateValues(){

const amounts = transactions.map(t => t.amount);

const total = amounts.reduce((acc,item)=>acc+item,0).toFixed(2);

const income = amounts
.filter(item=>item>0)
.reduce((acc,item)=>acc+item,0)
.toFixed(2);

const expense = (
amounts
.filter(item=>item<0)
.reduce((acc,item)=>acc+item,0)*-1
).toFixed(2);

balance.innerText = `$${total}`;

money_plus.innerText = `+$${income}`;

money_minus.innerText = `-$${expense}`;

}

function addTransaction(){

const text = document.getElementById("text").value;

const amount = +document.getElementById("amount").value;

if(text === "" || amount === "") return;

const transaction = {
id: Date.now(),
text,
amount
};

transactions.push(transaction);

addTransactionDOM(transaction);

updateValues();

localStorage.setItem("transactions",JSON.stringify(transactions));

document.getElementById("text").value="";
document.getElementById("amount").value="";
}

function addTransactionDOM(transaction){

const li = document.createElement("li");

li.innerHTML = `
${transaction.text}
<span>${transaction.amount}</span>
`;

list.appendChild(li);

}

transactions.forEach(addTransactionDOM);

updateValues();
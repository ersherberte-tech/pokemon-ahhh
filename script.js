const cardsDiv=document.getElementById("cards");

const progress=document.getElementById("progress");

document.getElementById("loadBtn").onclick=loadSet;

async function loadSet(){

const set=document.getElementById("setInput").value.trim();

if(!set)return;

cardsDiv.innerHTML="Loading...";

const res=await fetch(`https://api.pokemontcg.io/v2/cards?q=set.id:${set}&pageSize=500`);

const data=await res.json();

cardsDiv.innerHTML="";

let total=data.data.length;

let owned=0;

data.data.sort((a,b)=>Number(a.number)-Number(b.number));

data.data.forEach(card=>{

const id=card.id;

const save=JSON.parse(localStorage.getItem(id))||{

normal:false,

reverse:false,

holo:false

};

if(save.normal||save.reverse||save.holo)

owned++;

const div=document.createElement("div");

div.className="card";

div.innerHTML=`

<img src="${card.images.small}">

<h3>${card.name}</h3>

<p>#${card.number}</p>

<p>${card.rarity||"Unknown"}</p>

<div class="checks">

<label>

Normal

<input type="checkbox"

${save.normal?"checked":""}

onchange="save('${id}','normal',this.checked)">

</label>

<label>

Reverse

<input type="checkbox"

${save.reverse?"checked":""}

onchange="save('${id}','reverse',this.checked)">

</label>

<label>

Holo

<input type="checkbox"

${save.holo?"checked":""}

onchange="save('${id}','holo',this.checked)">

</label>

</div>

`;

cardsDiv.appendChild(div);

});

progress.innerHTML=`${owned} / ${total} Collected`;

}

function save(id,type,value){

let data=JSON.parse(localStorage.getItem(id))||{

normal:false,

reverse:false,

holo:false

};

data[type]=value;

localStorage.setItem(id,JSON.stringify(data));

loadSet();

}

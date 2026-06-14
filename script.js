let loot = [

    {name:"mango tree", value:35},

    {name:"apple tree",value:15},

    {name:"Pear tree",value:5},

    {name:"peach tree",value:40},

    {name: "Dragonfruit tree",value:5},

    {name: "passion Fruit tree", value:5},

    {name:"lychee tree",value:95},

    {name:" blackberry bush", value:10}
];


 document.getElementById("addLootBtn")
.addEventListener ("click", function () {



    let name = document.getElementById("lootName").value;

    let value = Number(document.getElementById("lootValue").value);

    let message = document.getElementById("message");



if (name ==="") {

    message.textContent = "Enter a loot name";
    return;
}

if (isNaN(value) || value < 0) {

    message.textContent = "enter a valid value.";
    return;
}

loot.push( {

    name: name,

   value: value



});

message.textContent="";

let output = "";

for (let i = 0; i < loot.length; i++) { 

    output += "[" + (i + 1) + "]"+
    loot [i].name + "-"+
    loot [i].value + "<br>";
}

document.getElementById ("lootList").innerHTML = output;

let total = 0;

for (let i = 0; i < loot.length; i++) { 
    total += loot [i].value;
}

document.getElementById("totalValue").textContent = 
"Total Loot Value: " + total; 

document.getElementById("lootName").value ="";
document.getElementById("lootValue").value ="";
});

/* Reflection

In the process of developing the webpage, when I first started implementing code, I wasn't able to figure out how I could add the button to enter the information prior to the item options.
i had also encountered that before the push() code proccessed the array contained existing loot. after running the array additional items appeared. the display didn't change for awhile until i implemented
Changed into the array. Additionally, I had redone the entire code loop as it was not showing up on the website through GitHub. */
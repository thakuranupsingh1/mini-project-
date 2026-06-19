export const moods=[


{

name:"Happy",

emoji:"😊",

score:5,

color:"bg-green-500"

},


{

name:"Excited",

emoji:"🤩",

score:4,

color:"bg-blue-500"

},


{

name:"Neutral",

emoji:"😐",

score:3,

color:"bg-yellow-500"

},


{

name:"Sad",

emoji:"😔",

score:2,

color:"bg-orange-500"

},


{

name:"Angry",

emoji:"😡",

score:1,

color:"bg-red-500"

},


{

name:"Stressed",

emoji:"😫",

score:2,

color:"bg-purple-500"

}



]



export const getMoodColor=(mood)=>{


switch(mood){


case "Happy":

return "#22C55E"



case "Excited":

return "#3B82F6"



case "Neutral":

return "#FACC15"



case "Sad":

return "#F97316"



case "Angry":

return "#EF4444"



case "Stressed":

return "#A855F7"



default:


return "#CBD5E1"


}


}

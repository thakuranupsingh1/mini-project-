import Calendar from 'react-calendar'

import 'react-calendar/dist/Calendar.css'

import {format} from 'date-fns'



export default function MoodHeatmap({

entries,

selectedDate,

setSelectedDate

}){


return(


<div className="bg-slate-800 rounded-3xl p-5">


<h2 className="text-white text-2xl font-bold mb-4">


Calendar


</h2>



<Calendar



value={selectedDate}



onChange={setSelectedDate}



tileClassName={({date})=>{


const key=


format(

date,

'yyyy-MM-dd'

)



const mood=


entries[key]?.mood




if(mood==="Happy")

return "bg-green-500 text-white"



if(mood==="Excited")

return "bg-blue-500 text-white"



if(mood==="Neutral")

return "bg-yellow-400"



if(mood==="Sad")

return "bg-orange-500 text-white"



if(mood==="Angry")

return "bg-red-500 text-white"



if(mood==="Stressed")

return "bg-purple-500 text-white"



}




}


/>




</div>



)



}
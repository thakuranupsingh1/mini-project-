import {

PieChart,

Pie,

Cell,

Tooltip,

ResponsiveContainer

}

from 'recharts'


const COLORS=[


'#22C55E',

'#3B82F6',

'#FACC15',

'#F97316',

'#EF4444',

'#A855F7'

]



export default function MoodPieChart(

{

entries

}

){



const moodCount={}



Object.values(entries)

.forEach((e)=>{


if(e.mood){


moodCount[e.mood]=


(moodCount[e.mood]||0)+1



}


})




const data=


Object.keys(moodCount)

.map((m)=>({

name:m,

value:moodCount[m]

}))




return(


<div className="bg-slate-800 rounded-3xl p-5">



<h2 className="text-white text-2xl font-bold mb-5">


Mood Distribution


</h2>




<div className="h-72">



<ResponsiveContainer>




<PieChart>




<Pie


data={data}



dataKey="value"



nameKey="name"



outerRadius={90}



label



>



{


data.map((entry,index)=>(



<Cell



fill={


COLORS[


index%COLORS.length


]


}



/>


))



}



</Pie>




<Tooltip/>



</PieChart>




</ResponsiveContainer>



</div>




</div>



)



}
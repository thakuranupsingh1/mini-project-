import {

differenceInCalendarDays,

parseISO

}

from 'date-fns'
export default function MoodStats({entries}){

const values=Object.values(entries)
const dates=


Object.keys(entries)


.sort()




let currentStreak=0


let longestStreak=0



for(let i=dates.length-1;i>=0;i--){



if(i===dates.length-1){


currentStreak++


}



else{


let diff=


differenceInCalendarDays(


parseISO(


dates[i+1]


),


parseISO(


dates[i]


)


)



if(diff===1)


currentStreak++


else


break


}



}





let temp=1




for(let i=1;i<dates.length;i++){



let diff=


differenceInCalendarDays(


parseISO(


dates[i]


),


parseISO(


dates[i-1]


)


)




if(diff===1){


temp++


}



else{


temp=1


}




longestStreak=


Math.max(


longestStreak,


temp


)



}

const total=values.length


const avg=

total


?


(

values.reduce(

(a,b)=>a+(b.score||0),

0

)

/


total


).toFixed(1)


:


0



const moods={}


values.forEach(e=>{

if(e.mood)

moods[e.mood]=(moods[e.mood]||0)+1

})



let most="None"

let count=0



Object.keys(moods)

.forEach(m=>{

if(moods[m]>count){

count=moods[m]

most=m

}

})



return(


<div className="grid grid-cols-2 gap-4">



<div className="bg-slate-800 p-5 rounded-3xl">

<p className="text-slate-400">

Entries

</p>

<h1 className="text-3xl text-white">

{total}

</h1>

</div>




<div className="bg-slate-800 p-5 rounded-3xl">

<p className="text-slate-400">

Average

</p>

<h1 className="text-3xl text-white">

{avg}

</h1>

</div>




<div className="bg-slate-800 p-5 rounded-3xl">

<p className="text-slate-400">

Most Mood

</p>

<h1 className="text-2xl text-white">

{most}

</h1>

</div>




<div className="bg-slate-800 p-5 rounded-3xl">

<p className="text-slate-400">

Count
<div className="bg-slate-800 p-5 rounded-3xl">

<p className="text-slate-400">

Current Streak


</p>


<h1 className="text-3xl text-white">


{currentStreak}


</h1>


</div>






<div className="bg-slate-800 p-5 rounded-3xl">

<p className="text-slate-400">

Longest Streak


</p>


<h1 className="text-3xl text-white">


{longestStreak}


</h1>


</div>

</p>

<h1 className="text-3xl text-white">

{count}

</h1>

</div>




</div>

)

}
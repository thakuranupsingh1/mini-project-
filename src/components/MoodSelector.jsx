import { moods } from "../utils/helpers";
import { format } from "date-fns";

export default function MoodSelector({
  entries,
  setEntries,
  selectedDate
}) {

const key = format(selectedDate,"yyyy-MM-dd");

const currentMood = entries[key]?.mood;


const saveMood=(m)=>{

setEntries({

...entries,

[key]:{

...entries[key],

mood:m.name,

score:m.score

}

})

}



return(

<div className="bg-slate-800 rounded-3xl p-5 shadow-xl">


<h2 className="text-white text-2xl font-bold mb-5">

Select Mood

</h2>



<div className="grid grid-cols-2 md:grid-cols-3 gap-4">


{


moods.map((m)=>(


<div


key={m.name}


onClick={()=>saveMood(m)}



className={`


${m.color}



p-4 md:p-5



rounded-2xl



cursor-pointer



text-center



shadow-lg



transition-all



duration-300



hover:scale-105



hover:shadow-2xl




${
currentMood===m.name

?

"ring-4 ring-white"

:

""

}


rounded-2xl


cursor-pointer


text-center


transition-all


duration-300



hover:scale-105




${


currentMood===m.name


?


"ring-4 ring-white"


:


""


}




`}



>


<div className="text-4xl md:text-5xl">


{m.emoji}


</div>



<p className="mt-2 text-sm md:text-base font-semibold text-white">


{m.name}


</p>



</div>



))



}



</div>



</div>


)

}
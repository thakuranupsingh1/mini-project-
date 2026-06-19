import {format} from 'date-fns'



export default function NotesEditor(


{


entries,

setEntries,

selectedDate


}


){



const key=


format(


selectedDate,

'yyyy-MM-dd'


)



const note=


entries[key]?.note || ""




const saveNote=(e)=>{


setEntries({



...entries,



[key]:{



...entries[key],



note:e.target.value



}



})


}




return(



<div className="bg-slate-800 rounded-3xl p-5">


<h2 className="text-white text-2xl font-bold mb-4">


Daily Notes


</h2>



<p className="text-slate-400 mb-4">


Selected Date


<br/>


{key}


</p>




<textarea



value={note}



onChange={saveNote}



rows="8"



placeholder="Write your thoughts..."



className="


w-full



bg-slate-700



rounded-xl



p-4



text-white



"



>



</textarea>




</div>



)



}
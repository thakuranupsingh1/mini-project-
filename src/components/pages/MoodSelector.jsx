import {FaSmile} from 'react-icons/fa'
import {FaSadTear} from 'react-icons/fa'
import {FaAngry} from 'react-icons/fa'
import {FaMeh} from 'react-icons/fa'


const moods=[

{
emoji:"😊",
name:"Happy"
},

{
emoji:"😔",
name:"Sad"
},

{
emoji:"😡",
name:"Angry"
},

{
emoji:"😐",
name:"Neutral"
}


]



export default function MoodSelector(){


return(


<div className="bg-white p-5 rounded-xl shadow">


<h2 className="font-bold mb-4">

Select Mood

</h2>



<div className="grid grid-cols-2 gap-4">


{


moods.map((m)=>(


<div


className="bg-pink-100 p-5 rounded-xl text-center hover:scale-105 duration-300 cursor-pointer"


>


<div className="text-5xl">

{m.emoji}

</div>


<p>

{m.name}

</p>



</div>



))

}



</div>


</div>

)


}

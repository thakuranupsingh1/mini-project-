import Calendar from 'react-calendar'

import 'react-calendar/dist/Calendar.css'


export default function CalendarHeatmap(){


return(

<div className="bg-white p-5 rounded-xl shadow">

<h2 className="font-bold mb-4">

Mood Calendar

</h2>


<Calendar/>


</div>

)

}
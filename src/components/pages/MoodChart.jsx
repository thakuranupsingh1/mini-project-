import {


LineChart,
Line,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer


} from 'recharts'


const data=[


{

day:'Mon',
mood:3

},

{

day:'Tue',
mood:4

},

{

day:'Wed',
mood:2

},

{

day:'Thu',
mood:5

},

{

day:'Fri',
mood:4

},

{

day:'Sat',
mood:3

},

{

day:'Sun',
mood:5

}



]



export default function MoodChart(){


return(


<div className="bg-white rounded-xl p-5 shadow">


<h2 className="font-bold mb-5">

Weekly Trends

</h2>


<div className="h-64">


<ResponsiveContainer>



<LineChart data={data}>


<XAxis dataKey="day"/>

<YAxis/>

<Tooltip/>


<Line

type="monotone"

dataKey="mood"

stroke="#6366f1"

strokeWidth={3}

/>


</LineChart>



</ResponsiveContainer>


</div>



</div>


)

}
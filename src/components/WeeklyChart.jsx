import {
ResponsiveContainer,
AreaChart,
Area,
XAxis,
YAxis,
Tooltip,
CartesianGrid
} from 'recharts'

export default function WeeklyChart({entries}){


const data=Object.entries(entries)

.slice(-7)

.map(([date,value])=>({

date:date.slice(5),

score:value.score || 0

}))



return(

<div className="bg-slate-800 rounded-3xl p-5">


<h2 className="text-white text-2xl font-bold mb-5">

Weekly Trends

</h2>



<div className="h-72">


<ResponsiveContainer>



<AreaChart data={data}>


<CartesianGrid strokeDasharray="3 3"/>



<XAxis dataKey="date"/>



<YAxis domain={[0,5]}/>



<Tooltip/>




<Area


type="monotone"


dataKey="score"


stroke="#6366F1"


fill="#818CF8"



/>



</AreaChart>



</ResponsiveContainer>



</div>



</div>


)


}
import jsPDF from 'jspdf'
import Papa from 'papaparse'

export default function ExportButtons({entries}){

const exportPDF=()=>{

const doc=new jsPDF()

doc.text("Mood Journal Report",20,20)

let y=40

Object.entries(entries).forEach(([date,val])=>{

doc.text(

`${date} - ${val.mood || 'No Mood'} - ${val.note || ''}`,

20,

y

)

y+=10

})

doc.save("MoodReport.pdf")

}


const exportCSV=()=>{

const csv=Papa.unparse(

Object.entries(entries).map(

([date,val])=>({

date,

mood:val.mood,

score:val.score,

note:val.note

})

)

)

const blob=new Blob(

[csv],

{

type:'text/csv'

}

)

const url=URL.createObjectURL(blob)

const a=document.createElement('a')

a.href=url

a.download="MoodReport.csv"

a.click()

}



return(

<div className="flex gap-3">


<button


onClick={exportPDF}


className="bg-indigo-600 px-4 py-2 rounded-xl text-white"


>


Export PDF


</button>



<button


onClick={exportCSV}


className="bg-green-600 px-4 py-2 rounded-xl text-white"


>


Export CSV


</button>



</div>

)

}
export default function Notes(){


return(


<div className="bg-white p-5 rounded-xl shadow mt-5">


<h2 className="font-bold mb-4">

Daily Notes

</h2>


<textarea


className="w-full border p-3 rounded-lg"

rows="5"

placeholder="Write your thoughts..."


>


</textarea>


<button


className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg"


>

Save


</button>


</div>

)

}
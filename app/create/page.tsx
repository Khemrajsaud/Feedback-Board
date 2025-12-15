
"use client";
import React, { useState } from 'react'
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";


const page = () => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus ]= useState("");
    const router = useRouter();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title, description, status
      })
    })

    const data = await res.json();
   if (data.success){
    toast.success("Feedback created successfully!");
   } else{
     toast.error("Failed to create feedback");
   }
 router.push("/")


  }


 
  return (
    <div>

      <form onSubmit={handleSubmit} action="post">

        <div>
          <label htmlFor="">Title</label>
          <input onChange={(e) => setTitle(e.target.value)} type="text" placeholder='title enter' />
        </div>

        <div>
          <textarea onChange={(e) => setDescription(e.target.value)} placeholder='description'></textarea>
        </div>

          <div>
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <button type='submit'>Create New Feedback</button>
      </form>
    </div>
  )
}

export default page
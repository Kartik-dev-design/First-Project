import React from 'react'
import { useParams } from 'react-router-dom'
function User() {
    const {userid}=useParams()
  return (
<div className="bg-gray-600">
  <div className="max-w-7xl mx-auto px-4 py-6">
    <h1 className="text-white text-2xl text-center">
      User:{userid}
    </h1>
  </div>
</div>
  )
}
export default User
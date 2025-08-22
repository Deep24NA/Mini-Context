import React, { useContext } from 'react'
import UserContext from '../context/UserContext'


function Profile() {
    const { user } = useContext(UserContext)
    console.log(user);
    
    if(!user) return(
         <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <h2 className="text-xl font-semibold text-gray-700">
          Please login to see your profile.
        </h2>
      </div>
    )
     return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-400 via-teal-500 to-blue-500">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Profile</h2>

        <div className="space-y-4">
          <div>
            
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-lg font-medium text-gray-800">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Password</p>
            <p className="text-lg font-medium text-gray-800">{user.password}</p>
          </div>
        </div>
      </div>
    </div>
  );

}

export default Profile
import React from 'react'
import { MdAccessTime } from 'react-icons/md'

function DestinationCard({destination}) {
  return (
    <div className=''>
        {
            <div className="w-[350px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition ">
                      {/* Image section */}
                      <div className="relative">
                        <img
                          src={destination.image}
                          alt="Tour"
                          className="w-full h-[180px] object-cover"
                        />
            
                        {/* New badge */}
                        <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                          {destination.location}
                        </span>
                      </div>
            
                      {/* Content */}
                      <div className="p-4 space-y-2 text-center">
                        <h3 className="font-semibold text-lg">{destination.title}</h3>
                        
            
                        
                        <div>
                            <button className="bg-purple-600 hover:bg-purple-800 text-white px-4 py-2 rounded-full cursor-pointer mt-2 duration-700">{destination.buttonText}</button>
                        </div>
                      </div>
                    </div>
        }
    </div>
  )
}

export default DestinationCard
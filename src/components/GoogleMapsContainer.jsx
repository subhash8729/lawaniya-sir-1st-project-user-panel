import { GoogleMap, Marker } from '@react-google-maps/api'
import React, { useEffect, useState, useCallback, useMemo, memo } from 'react'
import { useJsApiLoader } from '@react-google-maps/api'

// Move constants outside component to prevent recreation
const locationObj = {
  Barmer: { lat: 25.75, lng: 71.39 },
  Jaipur: { lat: 26.91, lng: 75.79 }
}

const defaultCenter = { lat: 23.4733, lng: 77.9470 }
const mapContainerStyle = { width: "100%", height: "100%" }

const GoogleMapsContainer = memo(({ locations, selectedDistrict }) => {
  const [map, setMap] = useState(null)

  // Memoize the locations to prevent unnecessary marker re-renders
  const memoizedLocations = useMemo(() => {
    return locations || []
  }, [locations])

  // Memoize map load handler
  const onMapLoad = useCallback((mapInstance) => {
    setMap(mapInstance)
  }, [])

  // Handle district change with useEffect
  useEffect(() => {
    if (selectedDistrict && map && locationObj[selectedDistrict]) {
      map.panTo(locationObj[selectedDistrict])
      map.setZoom(8)
    }
  }, [selectedDistrict, map])

  // Memoize marker components to prevent recreation
  const markers = useMemo(() => {
    return memoizedLocations.map((location, index) => (
      <Marker 
        key={`marker-${index}-${location.lat}-${location.lng}`} 
        position={{ lat: location.lat, lng: location.lng }} 
      />
    ))
  }, [memoizedLocations])

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyBUBVAzXAMhahRWrW7b2VVhwtvJaNz40hg"
  })

  if (!isLoaded) {
    return <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="text-gray-600">Loading Maps...</div>
    </div>
  }

  return (
    <div className='w-full h-full bg-amber-700'>
      <GoogleMap
        center={defaultCenter}
        zoom={5}
        mapContainerStyle={mapContainerStyle}
        onLoad={onMapLoad}
      >
        {markers}
      </GoogleMap>
    </div>
  )
})

// Add display name for debugging
GoogleMapsContainer.displayName = 'GoogleMapsContainer'

export default GoogleMapsContainer
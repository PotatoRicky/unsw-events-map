import './App.css'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import "leaflet/dist/leaflet.css"

function App() {

  return (
    <>
      <MapContainer 
        center={[-33.9173, 151.2313]} 
        zoom={17}
        scrollWheelZoom={false} 
        style={{height: 600, width: 600}}
        minZoom={15}
        maxZoom={18}
        maxBounds={[
          [-33.93, 151.21],
          [-33.90, 151.25]
        ]}
      >
        <TileLayer
          url="https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}.png"
          attribution="© Stadia Maps © Stamen Design © OpenStreetMap"
        />
        <Marker position={[51.505, -0.09]}>
          <Popup>
            A pretty CSS3 popup. <br /> Easily customizable.
          </Popup>
        </Marker>
      </MapContainer>
    </>
  )
}

export default App

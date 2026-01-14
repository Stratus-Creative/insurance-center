'use client';

import { useEffect, useState } from 'react';

const locations = [
  {
    name: 'Main Office - Augusta',
    address: '1499 Ellis St., Augusta, GA 30901',
    phone: '(706) 722-4818',
    lat: 33.4799,
    lng: -81.9826,
    isMain: true,
  },
  {
    name: 'Columbia, SC Area',
    contact: 'Michelle',
    phone: '(803) 772-9113',
    lat: 34.0007,
    lng: -81.0348,
    isMain: false,
  },
  {
    name: 'Middle Georgia',
    contact: 'Peter',
    phone: '(706) 722-4818',
    cities: 'Macon, Warner Robins, Columbus',
    lat: 32.8407,
    lng: -83.6324,
    isMain: false,
  },
  {
    name: 'North Atlanta Area',
    contact: 'Jay',
    phone: '(678) 339-9956',
    cities: 'Alpharetta, Marietta, Duluth',
    lat: 34.0754,
    lng: -84.2941,
    isMain: false,
  },
  {
    name: 'Charlotte, NC Area',
    contact: 'Barbara',
    phone: '(704) 752-1033',
    cities: 'Charlotte, Winston-Salem, Raleigh-Durham',
    lat: 35.2271,
    lng: -80.8431,
    isMain: false,
  },
  {
    name: 'Greenville, SC Area',
    contact: 'Barbara',
    phone: '(864) 288-8214',
    cities: 'Anderson, Greenville, Spartanburg',
    lat: 34.8526,
    lng: -82.3940,
    isMain: false,
  },
];

export default function ServiceAreasMap() {
  const [MapComponent, setMapComponent] = useState<React.ComponentType<any> | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<typeof locations[0] | null>(null);

  useEffect(() => {
    // Dynamically import Leaflet components to avoid SSR issues
    import('react-leaflet').then((mod) => {
      import('leaflet').then((L) => {
        // Fix default marker icons
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
        });

        // Create the map component
        const { MapContainer, TileLayer, Marker, Popup } = mod;

        const Map = () => (
          <MapContainer
            center={[33.8, -82.5]}
            zoom={6}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations.map((location, index) => (
              <Marker
                key={index}
                position={[location.lat, location.lng]}
                eventHandlers={{
                  click: () => setSelectedLocation(location),
                }}
              >
                <Popup>
                  <div className="text-sm">
                    <p className="font-bold text-[#0c2340]">{location.name}</p>
                    {location.contact && <p className="text-gray-600">Contact: {location.contact}</p>}
                    {location.address && <p className="text-gray-600">{location.address}</p>}
                    {location.cities && <p className="text-gray-500 text-xs">{location.cities}</p>}
                    <p className="text-[#0d9488] font-semibold mt-1">{location.phone}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        );

        setMapComponent(() => Map);
      });
    });
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="decorative-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
            Our <span className="gradient-text">Locations</span>
          </h2>
          <p className="text-lg text-[#64748b]">
            Serving Georgia, South Carolina, and North Carolina with local representatives throughout the region.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-[#e2e8f0] rounded-2xl overflow-hidden h-[500px] relative">
              {/* Leaflet CSS */}
              <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
              />
              {MapComponent ? (
                <MapComponent />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-[#0c2340] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-[#64748b]">Loading map...</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Location List */}
          <div className="space-y-4">
            {locations.map((location, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl cursor-pointer transition-all ${
                  location.isMain
                    ? 'bg-[#0c2340] text-white'
                    : selectedLocation?.name === location.name
                    ? 'bg-[#0d9488]/10 border-2 border-[#0d9488]'
                    : 'bg-[#faf8f5] hover:bg-[#f1f5f9]'
                }`}
                onClick={() => setSelectedLocation(location)}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    location.isMain ? 'bg-[#c9a962]' : 'bg-[#0c2340]'
                  }`}>
                    <svg className={`w-4 h-4 ${location.isMain ? 'text-[#0c2340]' : 'text-[#c9a962]'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold text-sm ${location.isMain ? 'text-white' : 'text-[#0c2340]'}`}>
                      {location.name}
                    </h4>
                    {location.contact && (
                      <p className={`text-xs ${location.isMain ? 'text-white/70' : 'text-[#64748b]'}`}>
                        Contact: {location.contact}
                      </p>
                    )}
                    {location.address && (
                      <p className={`text-xs ${location.isMain ? 'text-white/70' : 'text-[#64748b]'}`}>
                        {location.address}
                      </p>
                    )}
                    <a
                      href={`tel:${location.phone.replace(/[^0-9]/g, '')}`}
                      className={`text-sm font-semibold ${
                        location.isMain ? 'text-[#c9a962]' : 'text-[#0d9488]'
                      } hover:underline`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {location.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

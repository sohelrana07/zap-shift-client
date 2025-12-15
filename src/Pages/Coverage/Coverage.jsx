import React, { useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";
import { IoSearch } from "react-icons/io5";

const Coverage = () => {
  const position = [23.685, 90.3563];
  const serviceCenters = useLoaderData();
  const mapRef = useRef(null);

  // handle location Search
  const handleSearch = (e) => {
    e.preventDefault();

    const location = e.target.location.value;
    const district = serviceCenters.find((c) =>
      c.district
        .toLowerCase()
        .includes(location.split(" ").join("").toLowerCase())
    );
    if (district) {
      const coord = [district.latitude, district.longitude];
      // go to the location
      mapRef.current.flyTo(coord, 14);
      // console.log(district, coord);
    }
  };

  return (
    <div className="py-16 px-8 lg:p-22 rounded-4xl bg-white">
      {/* search and header  */}
      <div>
        <h1 className="text-3xl md:text-4xl lg:text-5xl text-secondary font-extrabold text-center md:text-left">
          We are available in 64 districts
        </h1>
        <form onSubmit={handleSearch} className="relative">
          <label className="input w-full md:w-[48%] my-14 outline-none bg-[#CBD5E1] border-none rounded-full">
            <IoSearch size={18} color="gray" />
            <input
              type="search"
              name="location"
              className="grow -ms-0.5"
              placeholder="Search"
            />
          </label>
          <button className="btn btn-primary hover:opacity-90 rounded-full border-none shadow-none px-7 py-2 text-secondary font-bold absolute top-[50%] -translate-y-[50%] -ms-20 z-10">
            Search
          </button>
        </form>
      </div>

      {/* location */}
      <h2 className="text-3xl text-secondary font-bold text-center md:text-left py-14 border-t border-gray-300">
        We deliver almost all over Bangladesh
      </h2>
      <div className="w-full h-[450px] overflow-hidden">
        <MapContainer
          center={position}
          zoom={7}
          scrollWheelZoom={false}
          className="h-full z-0"
          ref={mapRef}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {serviceCenters.map((center, index) => (
            <Marker key={index} position={[center.latitude, center.longitude]}>
              <Popup>
                <strong>{center.district}</strong> <br />{" "}
                <small>Service Area: {center.covered_area.join(", ")}</small>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default Coverage;

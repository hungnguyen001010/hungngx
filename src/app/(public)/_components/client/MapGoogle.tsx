"use client";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

export const MapGoogle = ({ link, show }: { link: string; show: boolean }) => {
    const mapContainerStyle = {
        width: "100%",
        height: "400px",
    };

    const center = {
        lat: 10.762622, // Vĩ độ (latitude)
        lng: 106.660172, // Kinh độ (longitude)
    };

    return (
        <div style={{ display: show ? "block" : "none" }}>
            {/* <LoadScript googleMapsApiKey="AIzaSyA5D5Je6dBZw4PTOswXEglux7FTZmbcLNU">
                <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    center={center}
                    zoom={15} 
                >
                </GoogleMap>
            </LoadScript> */}
            <iframe src={link} className="w-full h-[250px] sm:h-[400px]"></iframe>
        </div>
    );
};

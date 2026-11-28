"use client";

import React, { useEffect } from "react";
import styles from "@/styles/GoogleMap.module.css";

const GoogleMap: React.FC = () => {
  useEffect(() => {
    const initMap = () => {
      const locations = [
        {
          lat: 29.733195305013076,
          lng: -95.41927036218944,
          title: "The Morrell Law Firm",
        },
        { lat: 32.877845100154266, lng: -96.79885584928294, title: "Dallas" },
        { lat: 30.3679315551109, lng: -97.74339517744704, title: "Austin" },
        { lat: 31.953256737608014, lng: -102.36930574228711, title: "Odessa" },
        {
          lat: 27.899486490241314,
          lng: -97.39770126616457,
          title: "Corpus Christi",
        },
        {
          lat: 29.526181444506142,
          lng: -98.49859604695311,
          title: "San Antonio",
        },
        { lat: 27.602839452223043, lng: -99.50762362986524, title: "Laredo" },
        { lat: 30.08022344653744, lng: -94.12859778321915, title: "Beaumont" },
      ];

      const map = new window.google.maps.Map(
        document.getElementById("map") as HTMLElement,
        {
          zoom: 7,
          center: { lat: 30.159740596427146, lng: -96.24731400904052 },
          streetViewControl: false,
          fullscreenControl: false,
          zoomControl: false,
          // mapTypeId: window.google.maps.MapTypeId.SATELLITE,
        }
      );

      locations.forEach((location) => {
        new window.google.maps.Marker({
          position: location,
          map: map,
          title: location.title,
        });
      });
    };

    (window as any).initMap = initMap;

    if (!window.google) {
      // The map needs your own Google Maps JavaScript API key.
      if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) return;
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&callback=initMap`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    } else {
      initMap();
    }

    return () => {
      delete (window as any).initMap;
    };
  }, []);

  return (
    <section id="google-maps" className={styles.googleMap}>
      <div id="map" style={{ width: "100%", height: 800 }}></div>
    </section>
  );
};

export default GoogleMap;

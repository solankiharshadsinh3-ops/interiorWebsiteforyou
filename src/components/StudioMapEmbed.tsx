import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import type { Language } from '../types';
import { STUDIO_INFO } from '../data/business';
import { TRANSLATIONS } from '../data/translations';

interface StudioMapEmbedProps {
  apiKey: string;
  language: Language;
}

const StudioMapScene: React.FC<{ language: Language }> = ({ language }) => {
  const tLoc = TRANSLATIONS[language].location;
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [position, setPosition] = useState<{ lat: number; lng: number }>(
    STUDIO_INFO.defaultCoordinates
  );

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    const resolveStudioPlace = async () => {
      try {
        const PlaceClass = placesLib.Place;
        if (PlaceClass && typeof PlaceClass.searchByText === 'function') {
          const { places } = await PlaceClass.searchByText({
            textQuery:
              'Woodcast Design Satya Industrial Park-2 E-93 Bhuvaladi Ahmedabad Gujarat 382430',
            fields: ['location', 'displayName'],
            maxResultCount: 1,
          });
          if (!cancelled && places?.[0]?.location) {
            setPosition({
              lat: places[0].location.lat(),
              lng: places[0].location.lng(),
            });
          }
        }
      } catch {
        // Retain Bhuvaladi default coordinates on quota/network error
      }
    };

    resolveStudioPlace();
    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={position}
      center={position}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={STUDIO_INFO.name}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#1C1B19"
          borderColor="#C8A870"
          glyphColor="#C8A870"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#1C1B19]">
            <p className="font-semibold text-sm mb-1">{STUDIO_INFO.name}</p>
            <p className="text-xs text-[#57534E] leading-snug mb-2">
              {STUDIO_INFO.address.line1}, {STUDIO_INFO.address.line2}
            </p>
            <a
              href={STUDIO_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#8C6B37] underline"
            >
              {tLoc.openMaps}
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default function StudioMapEmbed({ apiKey, language }: StudioMapEmbedProps) {
  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker', 'places']}
      language={language === 'en' ? 'en' : language}
      region="IN"
    >
      <StudioMapScene language={language} />
    </APIProvider>
  );
}

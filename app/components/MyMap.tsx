import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerLabel,
  MarkerPopup,
} from "@/components/ui/map";
import { Button } from "@/components/ui/button";
import { Star, Navigation, Clock, ExternalLink } from "lucide-react";

const places = [
  {
    id: 1,
    location: "Jaipur",
    students: ["manu", "rachit", "varun", "hitest", "ishaan"],
    companies: ["aceternity", "Google", "Aceternity", "chai", "accentrue"],
    lng: 75.8267,
    lat: 26.9239,
  },
  {
    id: 2,
    location: "Bangalore",
    students: ["osama", "kalpitha"],
    companies: ["jp morgan", "bigbang"],
    lng: 77.5926,
    lat: 12.9716,
  },
];

export function MyMap() {
  return (
    <div className="h-screen w-full">
      <Map center={[78.4867, 20.5937]} zoom={5}>
        {places.map((place) => (
          <MapMarker key={place.id} longitude={place.lng} latitude={place.lat}>
            <MarkerContent>
              <div className="size-5 rounded-full bg-rose-500 border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform" />
              <MarkerLabel position="bottom">{place.location}</MarkerLabel>
            </MarkerContent>
            <MarkerPopup className="p-0 w-62">
              <div className="space-y-2 p-3">
                <div>
                  <h3 className="font-semibold text-foreground leading-tight">
                    {place.location}
                  </h3>
                </div>
                <div className="space-y-1">
                  <div className="text-sm">
                    <span className="font-medium">Students & Companies:</span>
                    <div className="text-muted-foreground space-y-0.5 mt-1">
                      {place.students.map((student, index) => (
                        <div key={index}>
                          {student} - {place.companies[index]}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </MarkerPopup>
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}

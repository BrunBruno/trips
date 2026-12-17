
import { useEffect, useRef } from "react";
import { useMapsLibrary } from "@vis.gl/react-google-maps";

export default function CountriesPlaceIds() {
  const geocodingLibrary = useMapsLibrary("geocoding");
  const started = useRef(false);

  useEffect(() => {
    if (!geocodingLibrary || started.current) return;

    started.current = true;

    const geocoder = new geocodingLibrary.Geocoder();

    const countries = [
      "Polska",
      "Czechy",
      "Niemcy",
      "Francja",
      "Chorwacja",
      "Słowacja",
    ];

    const delay = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    async function getCountries() {
      const results = [];

      for (const country of countries) {
        try {
          const response = await geocoder.geocode({
            address: country,
          });

          const result = response.results.find((r) =>
            r.types.includes("country")
          );

          results.push({
            cap: country,
            placeId: result?.place_id ?? "NIE ZNALEZIONO",
            types: result?.types,
          });
        } catch (error) {
          results.push({
            cap: country,
            placeId: "BŁĄD",
            error:
              error instanceof Error
                ? error.message
                : String(error),
          });
        }

        // Ograniczamy częstotliwość zapytań
        await delay(500);
      }

      console.table(results);

      console.log(
        "Wyniki do countriesAreas:",
        results.filter((r) => r.placeId !== "BŁĄD")
      );
    }

    getCountries();
  }, [geocodingLibrary]);

  return null;
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Leaf, MapPin, Navigation, X } from "lucide-react";

import { PROVINCE_BOX, StationMap, type MapTarget } from "@/components/shared/StationMap";
import baseMap from "@/data/konya-map.json";
import stationData from "@/data/konya-stations.json";
import {
  boxAround,
  formatSocket,
  placeStation,
  type MapBox,
  type PlacedStation,
  type Station,
} from "@/lib/station-map";
import { cn } from "@/lib/utils";

const stations = (stationData.stations as Station[])
  .map(placeStation)
  .sort((a, b) => b.maxPower - a.maxPower || a.name.localeCompare(b.name, "tr"));

/** The three central districts around Alaaddin Tepesi, in map units. */
const CITY_BOX: MapBox = [-700, -1500, 900, 400];
const CITY_DISTRICTS = ["Selçuklu", "Meram", "Karatay"];
const NEAR_BOX = 350;
const PAGE_SIZE = 40;

const socketFilters = [
  { value: "all", label: "Tümü" },
  { value: "dc", label: "DC hızlı" },
  { value: "ac", label: "AC" },
] as const;
type SocketFilter = (typeof socketFilters)[number]["value"];

const byTurkishName = new Intl.Collator("tr");
const districts = Array.from(new Set(stations.map((station) => station.district))).sort(
  byTurkishName.compare
);

const matchesSocket = (station: PlacedStation, filter: SocketFilter) =>
  filter === "all" || (filter === "dc" ? station.hasDc : station.hasAc);

function SocketBadges({ station }: { station: PlacedStation }) {
  return (
    <span className="flex flex-wrap gap-1.5">
      {station.sockets.map((socket) => (
        <span
          key={socket.join("-")}
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-semibold text-white",
            socket[0] === "DC" ? "bg-primary" : "bg-secondary"
          )}
        >
          {formatSocket(socket)}
        </span>
      ))}
    </span>
  );
}

/**
 * Lets visitors browse Konya's public charging stations on a map and in a list.
 */
export function StationExplorer() {
  const [socketFilter, setSocketFilter] = useState<SocketFilter>("all");
  const [district, setDistrict] = useState("");
  const [selected, setSelected] = useState<PlacedStation[]>([]);
  const [target, setTarget] = useState<MapTarget>({ box: CITY_BOX });
  const [limit, setLimit] = useState(PAGE_SIZE);
  const listRef = useRef<HTMLUListElement>(null);

  const matching = useMemo(
    () => stations.filter((station) => matchesSocket(station, socketFilter)),
    [socketFilter]
  );
  const visible = useMemo(
    () => matching.filter((station) => !district || station.district === district),
    [matching, district]
  );

  useEffect(() => {
    setLimit(PAGE_SIZE);
    setSelected([]);
    listRef.current?.scrollTo({ top: 0 });
  }, [socketFilter, district]);

  const chooseDistrict = (name: string) => {
    setDistrict(name);
    if (!name) {
      setTarget({ box: PROVINCE_BOX });
      return;
    }
    const inDistrict = stations.filter((station) => station.district === name);
    const [left, top, right, bottom] = CITY_DISTRICTS.includes(name)
      ? (baseMap.districts.find((item) => item.name === name)?.box as MapBox)
      : boxAround(inDistrict);
    const grow = Math.max(0, NEAR_BOX - Math.max(right - left, bottom - top)) / 2;
    setTarget({ box: [left - grow, top - grow, right + grow, bottom + grow] });
  };

  const openStation = (station: PlacedStation) => {
    setSelected([station]);
    setTarget({
      box: [
        station.x - NEAR_BOX,
        // The station sits above the middle, clear of its card.
        station.y - NEAR_BOX * 0.4,
        station.x + NEAR_BOX,
        station.y + NEAR_BOX * 1.6,
      ],
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div role="group" aria-label="Soket türü" className="flex gap-2">
          {socketFilters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={socketFilter === value}
              onClick={() => setSocketFilter(value)}
              className={cn(
                "h-11 flex-1 rounded-full border px-4 text-sm font-semibold outline-none transition focus-visible:ring-4 focus-visible:ring-secondary/40 sm:flex-none sm:px-5",
                socketFilter === value
                  ? "border-secondary bg-secondary text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-secondary/40"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="sm:w-60">
          <span className="sr-only">İlçe seçin</span>
          <select
            value={district}
            onChange={(event) => chooseDistrict(event.target.value)}
            className="input-shell h-11 rounded-full"
          >
            <option value="">Tüm ilçeler</option>
            {districts.map((name) => (
              <option key={name} value={name}>
                {name} ({matching.filter((station) => station.district === name).length})
              </option>
            ))}
          </select>
        </label>
        <div className="flex gap-4 text-sm font-semibold text-primary sm:ml-auto">
          <button
            type="button"
            className="min-h-11 underline-offset-4 hover:underline"
            onClick={() => setTarget({ box: CITY_BOX })}
          >
            Konya merkez
          </button>
          <button
            type="button"
            className="min-h-11 underline-offset-4 hover:underline"
            onClick={() => setTarget({ box: PROVINCE_BOX })}
          >
            Tüm il
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div>
          <div className="relative h-[26rem] overflow-hidden rounded-[1.5rem] sm:h-[32rem] lg:h-[38rem]">
            <StationMap
              stations={visible}
              selected={selected}
              district={district}
              target={target}
              onSelect={setSelected}
            />
            {selected.length ? (
              <div className="absolute inset-x-3 bottom-3 max-h-[62%] overflow-y-auto overscroll-contain rounded-2xl bg-white p-4 pr-12 shadow-xl sm:right-auto sm:w-[22rem]">
                <button
                  type="button"
                  aria-label="İstasyon bilgisini kapat"
                  onClick={() => setSelected([])}
                  className="absolute right-1 top-1 flex size-11 items-center justify-center rounded-full text-slate-500 hover:text-slate-900"
                >
                  <X className="size-5" />
                </button>
                <ul className="divide-y divide-slate-200">
                  {selected.map((station) => (
                    <li key={station.id} className="space-y-2 py-3 first:pt-0 last:pb-0">
                      <p className="font-semibold leading-snug text-slate-900">{station.name}</p>
                      <p className="text-sm text-slate-600">
                        {[station.brand, station.district].filter(Boolean).join(" · ")}
                      </p>
                      <SocketBadges station={station} />
                      {station.address ? (
                        <p className="text-xs leading-5 text-slate-500">{station.address}</p>
                      ) : null}
                      {station.green ? (
                        <p className="flex items-center gap-1.5 text-xs font-medium text-green-700">
                          <Leaf className="size-3.5" />
                          Yeşil şarj istasyonu
                        </p>
                      ) : null}
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
                      >
                        <Navigation className="size-4" />
                        Yol tarifi al
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-primary" />
              DC hızlı şarj var
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-secondary" />
              Yalnızca AC
            </span>
            <span>Sayılar, yakın istasyonların toplamıdır.</span>
          </div>
        </div>

        <div className="panel flex h-[24rem] flex-col overflow-hidden lg:h-[38rem]">
          <p aria-live="polite" className="border-b border-slate-200 px-5 py-4 text-sm text-slate-600">
            <strong className="text-base text-secondary">{visible.length} istasyon</strong>, güce göre
            sıralı
          </p>
          <ul ref={listRef} className="flex-1 overflow-y-auto overscroll-contain p-2">
            {visible.slice(0, limit).map((station) => {
              const isSelected = selected.some(({ id }) => id === station.id);

              return (
                <li key={station.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => openStation(station)}
                    className={cn(
                      "w-full space-y-1.5 rounded-2xl px-3 py-3 text-left outline-none transition hover:bg-secondary/5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary/60",
                      isSelected && "bg-secondary/10"
                    )}
                  >
                    <span className="block text-sm font-semibold leading-snug text-slate-900">
                      {station.name}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="size-3.5 shrink-0" />
                      {[station.district, station.brand].filter(Boolean).join(" · ")}
                    </span>
                    <SocketBadges station={station} />
                  </button>
                </li>
              );
            })}
            {visible.length > limit ? (
              <li className="p-2">
                <button
                  type="button"
                  onClick={() => setLimit((current) => current + PAGE_SIZE)}
                  className="h-11 w-full rounded-full border border-slate-200 text-sm font-semibold text-secondary hover:border-secondary/40"
                >
                  Daha fazla göster
                </button>
              </li>
            ) : null}
            {visible.length ? null : (
              <li className="px-3 py-6 text-sm leading-6 text-slate-600">
                Bu seçimle istasyon bulunamadı. Başka bir ilçe ya da soket türü deneyin.
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

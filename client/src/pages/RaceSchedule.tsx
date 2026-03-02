import { useState } from "react";
import { Loader2, MapPin, Calendar, Clock } from "lucide-react";
import { useAllRaces } from "@/hooks/useF1Data";
import { SEASONS, CURRENT_SEASON } from "@/lib/constants";
import { formatDate, formatTime, isRaceCompleted } from "@/lib/utils";

/**
 * Race Schedule Page
 * Displays all races for a season with results
 */
export default function RaceSchedule() {
  const [selectedSeason, setSelectedSeason] = useState(String(CURRENT_SEASON));
  const { data: races, loading, error } = useAllRaces(selectedSeason);

  const completedRaces = races?.filter((race: any) => isRaceCompleted(race)) || [];
  const upcomingRaces = races?.filter((race: any) => !isRaceCompleted(race)) || [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border py-8">
        <div className="container max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Race Schedule
          </h1>
          <p className="text-secondary-foreground">
            {selectedSeason} Formula 1 Season
          </p>
        </div>
      </div>

      {/* Season Selector */}
      <div className="bg-secondary/10 border-b border-border py-6">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <label className="text-secondary-foreground font-medium">
              Season:
            </label>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="bg-card text-foreground border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {SEASONS.map((season) => (
                <option key={season} value={season}>
                  {season}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container max-w-6xl mx-auto px-4 py-12">
        {loading && (
          <div className="flex justify-center items-center h-96">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-lg p-4 text-destructive">
            <p className="font-semibold">Error loading races</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {races && races.length > 0 && (
          <div className="space-y-12">
            {/* Upcoming Races */}
            {upcomingRaces.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6 text-accent">
                  Upcoming Races
                </h2>
                <div className="grid gap-4">
                  {upcomingRaces.map((race: any) => (
                    <div key={race.round} className="f1-card">
                      <div className="grid md:grid-cols-3 gap-6">
                        {/* Race Info */}
                        <div>
                          <p className="text-secondary-foreground text-sm mb-2">
                            Round {race.round}
                          </p>
                          <h3 className="text-2xl font-bold mb-2">
                            {race.name}
                          </h3>
                          <p className="text-secondary-foreground">
                            {race.Circuit?.Location?.country}
                          </p>
                        </div>

                        {/* Circuit Details */}
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-secondary-foreground text-sm">
                                Date
                              </p>
                              <p className="font-semibold">
                                {formatDate(race.date)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-secondary-foreground text-sm">
                                Time
                              </p>
                              <p className="font-semibold">
                                {race.time || "TBA"}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Circuit */}
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-secondary-foreground text-sm">
                              Circuit
                            </p>
                            <p className="font-semibold">
                              {race.Circuit?.circuitName}
                            </p>
                            <p className="text-secondary-foreground text-sm">
                              {race.Circuit?.Location?.locality}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Completed Races */}
            {completedRaces.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6">
                  Completed Races
                </h2>
                <div className="grid gap-4">
                  {completedRaces.map((race: any) => (
                    <div key={race.round} className="f1-card opacity-75">
                      <div className="grid md:grid-cols-3 gap-6">
                        {/* Race Info */}
                        <div>
                          <p className="text-secondary-foreground text-sm mb-2">
                            Round {race.round}
                          </p>
                          <h3 className="text-2xl font-bold mb-2">
                            {race.name}
                          </h3>
                          <p className="text-secondary-foreground">
                            {race.Circuit?.Location?.country}
                          </p>
                        </div>

                        {/* Race Date */}
                        <div className="flex items-start gap-3">
                          <Calendar className="w-5 h-5 text-secondary-foreground flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-secondary-foreground text-sm">
                              Date
                            </p>
                            <p className="font-semibold">
                              {formatDate(race.date)}
                            </p>
                          </div>
                        </div>

                        {/* Winner */}
                        {race.Results && race.Results[0] && (
                          <div>
                            <p className="text-secondary-foreground text-sm mb-2">
                              Winner
                            </p>
                            <p className="font-semibold">
                              {race.Results[0].Driver?.givenName}{" "}
                              {race.Results[0].Driver?.familyName}
                            </p>
                            <p className="text-secondary-foreground text-sm">
                              {race.Results[0].Constructor?.name}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {!loading && (!races || races.length === 0) && (
          <div className="text-center py-12">
            <p className="text-secondary-foreground text-lg">
              No races found for this season
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

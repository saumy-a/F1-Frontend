import { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Loader2 } from "lucide-react";
import { useDriverStandings } from "@/hooks/useF1Data";
import { SEASONS, CURRENT_SEASON } from "@/lib/constants";
import { getTeamColor, getNationalityFlag } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Driver Standings Page
 * Displays championship standings with season selector
 */
export default function DriverStandings() {
  const [selectedSeason, setSelectedSeason] = useState(String(CURRENT_SEASON));
  const { data: standings, loading, error } = useDriverStandings(selectedSeason);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border py-8">
        <div className="container max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Driver Standings
          </h1>
          <p className="text-secondary-foreground">
            {selectedSeason} Formula 1 Championship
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
            <p className="font-semibold">Error loading standings</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {standings && standings.length > 0 && (
          <div className="space-y-4">
            {standings.map((standing: any, index: number) => (
              <Link
                key={standing.Driver?.driverId}
                href={`/driver/${standing.Driver?.driverId}`}
              >
                <div className="f1-card group cursor-pointer">
                  <div className="flex items-center gap-4">
                    {/* Position */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                      <span className="text-xl font-bold text-accent">
                        {standing.position}
                      </span>
                    </div>

                    {/* Driver Info */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">
                          {getNationalityFlag(standing.Driver?.nationality)}
                        </span>
                        <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                          {standing.Driver?.givenName}{" "}
                          {standing.Driver?.familyName}
                        </h3>
                        <span
                          className="text-sm font-bold px-2 py-1 rounded text-white"
                          style={{
                            backgroundColor: getTeamColor(
                              standing.Constructors?.[0]?.name
                            ),
                          }}
                        >
                          #{standing.Driver?.permanentNumber}
                        </span>
                      </div>
                      <p className="text-secondary-foreground text-sm">
                        {standing.Constructors?.[0]?.name}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex-shrink-0 text-right">
                      <div className="text-3xl font-bold text-accent">
                        {standing.points}
                      </div>
                      <p className="text-secondary-foreground text-xs">
                        {standing.wins} wins
                      </p>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="w-5 h-5 text-secondary-foreground group-hover:text-accent transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && (!standings || standings.length === 0) && (
          <div className="text-center py-12">
            <p className="text-secondary-foreground text-lg">
              No standings data available for this season
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

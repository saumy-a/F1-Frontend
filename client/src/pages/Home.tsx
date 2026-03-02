import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Trophy, Zap, Calendar, Users } from "lucide-react";
import { useNextRace, useLatestRace, useDriverStandings } from "@/hooks/useF1Data";
import { formatDate, formatDateTime, getTimeUntil, getTeamColor } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Home Page - F1 Dashboard Landing
 * Displays hero section, next race info, and quick links to other sections
 */
export default function Home() {
  const { data: nextRace, loading: nextRaceLoading } = useNextRace();
  const { data: latestRace, loading: latestRaceLoading } = useLatestRace();
  const { data: driverStandings } = useDriverStandings();

  const [countdownTime, setCountdownTime] = useState("");

  // Update countdown timer
  useEffect(() => {
    if (!nextRace?.date) return;

    const updateCountdown = () => {
      setCountdownTime(getTimeUntil(`${nextRace.date}T${nextRace.time || "00:00:00"}`));
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [nextRace]);

  const leader = driverStandings?.[0];
  const secondPlace = driverStandings?.[1];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663396685294/L8zYH95a3xonumAkVF5bns/f1-hero-background-3vjadUFRmbaZxaeMHjrhmQ.webp')`,
          backgroundAttachment: "fixed",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Hero Content */}
        <div className="relative z-10 container max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Formula 1 Dashboard
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">
            Real-time standings, race schedules, and driver profiles
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/driver-standings">
              <Button className="f1-button-primary text-lg px-8 py-3">
                View Standings <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/race-schedule">
              <Button className="f1-button-secondary text-lg px-8 py-3">
                Race Calendar <Calendar className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Next Race Section */}
      {nextRace && !nextRaceLoading && (
        <section className="py-16 md:py-24 bg-secondary/20 border-b border-border">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Next Race
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Race Info Card */}
              <div className="f1-card">
                <div className="mb-6">
                  <p className="text-secondary-foreground text-sm mb-2">
                    Round {nextRace.round}
                  </p>
                  <h3 className="text-3xl font-bold mb-2">
                    {nextRace.name}
                  </h3>
                  <p className="text-secondary-foreground">
                    {nextRace.Circuit?.Location?.country}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-secondary-foreground">Date</span>
                    <span className="font-semibold">
                      {formatDate(nextRace.date)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-secondary-foreground">Time</span>
                    <span className="font-semibold">{nextRace.time || "TBA"}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-secondary-foreground">Circuit</span>
                    <span className="font-semibold">
                      {nextRace.Circuit?.circuitName}
                    </span>
                  </div>
                </div>
              </div>

              {/* Countdown Card */}
              <div className="f1-card bg-gradient-to-br from-accent/10 to-transparent border-accent/30">
                <div className="text-center h-full flex flex-col justify-center">
                  <p className="text-secondary-foreground mb-4">Time Until Race</p>
                  <div className="text-5xl md:text-6xl font-bold text-accent mb-4">
                    {countdownTime}
                  </div>
                  <Link href="/race-schedule">
                    <Button className="f1-button-primary w-full">
                      View Full Schedule
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Championship Leaders */}
      {leader && (
        <section className="py-16 md:py-24">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Championship Leaders
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Driver Leader */}
              <div className="f1-card">
                <div className="flex items-center gap-4 mb-6">
                  <Trophy className="w-8 h-8 text-accent" />
                  <h3 className="text-2xl font-bold">Driver</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-secondary-foreground text-sm mb-2">
                      1st Place
                    </p>
                    <p className="text-2xl font-bold">
                      {leader.Driver?.givenName} {leader.Driver?.familyName}
                    </p>
                    <p className="text-secondary-foreground">
                      {leader.Constructors?.[0]?.name}
                    </p>
                  </div>

                  <div className="bg-secondary/30 rounded-lg p-4">
                    <div className="text-4xl font-bold text-accent">
                      {leader.points}
                    </div>
                    <p className="text-secondary-foreground text-sm mt-1">
                      Points
                    </p>
                  </div>

                  {secondPlace && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-secondary-foreground text-sm mb-2">
                        2nd Place
                      </p>
                      <p className="text-lg font-semibold">
                        {secondPlace.Driver?.givenName}{" "}
                        {secondPlace.Driver?.familyName}
                      </p>
                      <p className="text-secondary-foreground">
                        {secondPlace.points} points
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="space-y-4">
                <div className="f1-card">
                  <div className="flex items-center gap-3 mb-3">
                    <Zap className="w-5 h-5 text-accent" />
                    <h4 className="font-semibold">Quick Links</h4>
                  </div>
                  <div className="space-y-2">
                    <Link href="/driver-standings">
                      <button className="w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                        <span className="font-medium">Driver Standings</span>
                        <ChevronRight className="w-4 h-4 float-right" />
                      </button>
                    </Link>
                    <Link href="/constructor-standings">
                      <button className="w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                        <span className="font-medium">Constructor Standings</span>
                        <ChevronRight className="w-4 h-4 float-right" />
                      </button>
                    </Link>
                    <Link href="/race-schedule">
                      <button className="w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                        <span className="font-medium">Race Schedule</span>
                        <ChevronRight className="w-4 h-4 float-right" />
                      </button>
                    </Link>
                  </div>
                </div>

                {latestRace && !latestRaceLoading && (
                  <div className="f1-card">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="w-5 h-5 text-accent" />
                      <h4 className="font-semibold">Latest Race</h4>
                    </div>
                    <p className="text-secondary-foreground text-sm mb-2">
                      {latestRace.name}
                    </p>
                    <p className="text-sm">
                      {formatDate(latestRace.date)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border py-8">
        <div className="container max-w-6xl mx-auto px-4 text-center text-secondary-foreground">
          <p>
            F1 Modern Dashboard • Data from Ergast F1 API • Built with React &
            TailwindCSS
          </p>
        </div>
      </footer>
    </div>
  );
}

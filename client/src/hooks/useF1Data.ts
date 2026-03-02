/**
 * Custom hooks for F1 data fetching
 */

import { useEffect, useState } from "react";
import * as api from "@/lib/api";

export interface UseF1DataOptions {
  autoRefresh?: boolean;
  refreshInterval?: number;
}

/**
 * Hook for fetching driver standings
 */
export function useDriverStandings(year: string = "current", options?: UseF1DataOptions) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getDriverStandings(year);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch driver standings");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    if (options?.autoRefresh) {
      const interval = setInterval(fetchData, options.refreshInterval || 60000);
      return () => clearInterval(interval);
    }
  }, [year, options?.autoRefresh, options?.refreshInterval]);

  return { data, loading, error };
}

/**
 * Hook for fetching constructor standings
 */
export function useConstructorStandings(year: string = "current", options?: UseF1DataOptions) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getConstructorStandings(year);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch constructor standings");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    if (options?.autoRefresh) {
      const interval = setInterval(fetchData, options.refreshInterval || 60000);
      return () => clearInterval(interval);
    }
  }, [year, options?.autoRefresh, options?.refreshInterval]);

  return { data, loading, error };
}

/**
 * Hook for fetching next race
 */
export function useNextRace(year: string = "current") {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getNextRace(year);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch next race");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year]);

  return { data, loading, error };
}

/**
 * Hook for fetching latest race results
 */
export function useLatestRace(year: string = "current") {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getLatestRace(year);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch latest race");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year]);

  return { data, loading, error };
}

/**
 * Hook for fetching all races
 */
export function useAllRaces(year: string = "current") {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getAllRaces(year);
        setData(result || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch races");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year]);

  return { data, loading, error };
}

/**
 * Hook for fetching driver profile
 */
export function useDriverProfile(year: string = "current", driverId: string) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!driverId) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getDriverProfile(year, driverId);
        setData(result || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch driver profile");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year, driverId]);

  return { data, loading, error };
}

/**
 * Hook for fetching constructor profile
 */
export function useConstructorProfile(year: string = "current", constructorId: string) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!constructorId) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getConstructorProfile(year, constructorId);
        setData(result || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch constructor profile");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year, constructorId]);

  return { data, loading, error };
}

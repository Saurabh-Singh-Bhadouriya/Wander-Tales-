import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer } from 'lucide-react';
import { motion } from 'motion/react';

interface WeatherData {
  temp: number;
  condition: string;
  description: string;
  icon?: string;
  humidity?: number;
  windSpeed?: number;
}

interface WeatherCardProps {
  location: string;
}

export function WeatherCard({ location }: WeatherCardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        const response = await fetch(`/api/weather?location=${encodeURIComponent(location)}`);
        const data = await response.json();
        if (response.ok) {
          setWeather(data);
        } else {
          setError(data.error || 'Failed to load weather');
        }
      } catch (err) {
        setError('Connection error');
      } finally {
        setLoading(false);
      }
    }

    if (location) {
      fetchWeather();
    }
  }, [location]);

  if (loading) {
    return (
      <div className="bg-brand-tan/50 animate-pulse rounded-3xl p-6 h-40 flex items-center justify-center">
        <Sun className="w-8 h-8 text-brand-green/20 animate-spin-slow" />
      </div>
    );
  }

  if (error || !weather) {
    return null; // Silently fail for weather UI
  }

  const getIcon = () => {
    const cond = weather.condition.toLowerCase();
    if (cond.includes('sun') || cond.includes('clear')) return <Sun className="w-8 h-8 text-amber-500" />;
    if (cond.includes('rain')) return <CloudRain className="w-8 h-8 text-blue-500" />;
    return <Cloud className="w-8 h-8 text-brand-muted" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-brand-border rounded-[2rem] p-6 shadow-sm overflow-hidden relative group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Thermometer className="w-24 h-24 text-brand-green" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-tan rounded-2xl">
              {getIcon()}
            </div>
            <div>
              <h4 className="font-serif font-bold text-brand-heading">{location}</h4>
              <p className="text-[10px] uppercase font-bold tracking-widest text-brand-muted">{weather.condition}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-3xl font-serif font-bold text-brand-green">{weather.temp}°C</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-border">
          {weather.humidity !== undefined && (
            <div className="flex items-center gap-2 text-xs font-bold text-brand-muted uppercase tracking-widest">
              <Droplets className="w-3.5 h-3.5 text-blue-400" />
              <span>{weather.humidity}% Humidity</span>
            </div>
          )}
          {weather.windSpeed !== undefined && (
            <div className="flex items-center gap-2 text-xs font-bold text-brand-muted uppercase tracking-widest">
              <Wind className="w-3.5 h-3.5 text-emerald-400" />
              <span>{weather.windSpeed} m/s</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

//import React, { useState } from 'react';
import { useEffect, useState } from 'react';

import { Search, ThermometerSun, Droplets, CloudRain, Wind, ThermometerSnowflake } from 'lucide-react';

function WeatherPanel(){
    const [weather, setWeather] = useState(null);
    const [search, setSearch] = useState('');
    
    const getWeather = (city) => {
        //this will be later changed with render link when hosted on vercel or netlify
        fetch(`http://localhost:8000/api/weather?city=${city}`)
            .then(res => res.json())
            .then(data => {
                const formattedWeather = {
                    city: data.name,
                    temp: Math.round(data.main.temp),
                    maxTemp: Math.round(data.main.temp_max),
                    minTemp: Math.round(data.main.temp_min),
                    humidity: data.main.humidity,
                    cloudy: data.clouds.all,
                    windSpeed: data.wind.speed,
                    description: data.weather[0].description,
                    date: new Date().toDateString()
                };

                setWeather(formattedWeather);
            })
            .catch(err => console.error(err));
    };
    
    useEffect(() => {
        getWeather("Shimla");
    }, []);

     if (!weather) {
        return <div className="text-white">Loading weather...</div>;
    }

    //check if weather data is available before rendering the component


    // const WeatherPanel = ({ weather }) => {
    // const [search, setSearch] = useState('');

    return (
        <div className="glass-panel h-full flex flex-col p-6 lg:p-8 min-h-[500px]">
            {/* Search Bar */}
            <div className="relative mb-10 text-white/50 focus-within:text-white/90 transition-colors">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2" size={18} />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            getWeather(search);
                        }
                    }}
                    placeholder="Search Location..."
                    className="w-full bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-white/30 text-white placeholder-white/30 shadow-inner transition-all hover:bg-black/30"
                />
            </div>

            {/* Main Weather Component */}
            <div className="flex flex-col items-center justify-center py-4 mb-2">
                <div className="flex items-center gap-4 mb-2 text-glow relative right-4">
                    <span className="text-[4rem] md:text-[4rem] font-light leading-none tracking-tighter">{weather.temp}°</span>
                    <div className="flex flex-col justify-center translate-y-2">
                        <span className="text-3xl md:text-4xl font-semibold tracking-wide">             {weather.city}</span>
                        <span className="text-xs text-white/60 tracking-wider uppercase mt-2 font-mono">
                            {weather.date}
                        </span>
                    </div>
                </div>
            </div>

            <div className="mt-8 mb-10 text-center text-sm font-bold tracking-[0.2em] uppercase text-white/90 leading-relaxed max-w-[85%] mx-auto">
                {weather.description}
            </div>

            {/* Decorative Divider */}
            <div className="w-16 h-[5px] bg-red-400/50 mx-auto mb-10 rounded-full"></div>

            {/* Weather Details Grid */}
            <div className="flex flex-col gap-6 px-4 flex-1 justify-end pb-4 font-light text-sm md:text-base">
                <div className="flex items-center justify-between text-white/70 hover:text-white transition-colors">
                    <span>Temp max</span>
                    <div className="flex items-center gap-3">
                        <span className="font-medium tracking-wider">{weather.maxTemp}°</span>
                        <ThermometerSun size={18} className="text-red-300/80" />
                    </div>
                </div>

                <div className="flex items-center justify-between text-white/70 hover:text-white transition-colors">
                    <span>Temp min</span>
                    <div className="flex items-center gap-3">
                        <span className="font-medium tracking-wider">{weather.minTemp}°</span>
                        <ThermometerSnowflake size={18} className="text-blue-300/80" />
                    </div>
                </div>

                <div className="flex items-center justify-between text-white/70 hover:text-white transition-colors">
                    <span>Humidity</span>
                    <div className="flex items-center gap-3">
                        <span className="font-medium tracking-wider">{weather.humidity}%</span>
                        <Droplets size={18} className="text-cyan-300/80" />
                    </div>
                </div>

                <div className="flex items-center justify-between text-white/70 hover:text-white transition-colors">
                    <span>Cloudy</span>
                    <div className="flex items-center gap-3">
                        <span className="font-medium tracking-wider">{weather.cloudy}%</span>
                        <CloudRain size={18} className="text-gray-300/80" />
                    </div>
                </div>

                <div className="flex items-center justify-between text-white/70 hover:text-white transition-colors">
                    <span>Wind</span>
                    <div className="flex items-center gap-3">
                        <span className="font-medium tracking-wider">{weather.windSpeed}km/h</span>
                        <Wind size={18} className="text-teal-300/80" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherPanel;

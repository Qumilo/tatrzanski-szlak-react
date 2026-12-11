import { useEffect, useState } from 'react';

function getSunStatus(now, sunSchedule) {
  const month = now.getMonth() + 1;
  const sched = sunSchedule[month] || { riseH: 6, riseM: 30, setH: 17, setM: 0 };

  const todaySunrise = new Date(now);
  todaySunrise.setHours(sched.riseH, sched.riseM, 0, 0);

  const todaySunset = new Date(now);
  todaySunset.setHours(sched.setH, sched.setM, 0, 0);

  if (now < todaySunrise) {
    const diffMs = todaySunrise - now;
    const hrs = Math.floor(diffMs / (1000 * 60 * 60));
    const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return {
      prefix: '🌙 Noc na szlaku – do wschodu słońca: ',
      duration: `${hrs}h ${mins}m`,
    };
  }

  if (now >= todaySunrise && now < todaySunset) {
    const diffMs = todaySunset - now;
    const hrs = Math.floor(diffMs / (1000 * 60 * 60));
    const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return {
      prefix: '☀️ Dzień – do zmierzchu: ',
      duration: `${hrs}h ${mins}m`,
    };
  }

  const tomorrowSunrise = new Date(todaySunrise);
  tomorrowSunrise.setDate(tomorrowSunrise.getDate() + 1);
  const diffMs = tomorrowSunrise - now;
  const hrs = Math.floor(diffMs / (1000 * 60 * 60));
  const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return {
    prefix: '🌙 Noc na szlaku – do wschodu słońca: ',
    duration: `${hrs}h ${mins}m`,
  };
}

function TopBar({ baseLocation, sunSchedule }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const sunStatus = getSunStatus(now, sunSchedule);

  return (
    <div className="top-bar">
      <div className="container top-bar-inner">
        <span>
          📍 Baza wypadowa: <strong>{baseLocation}</strong>
        </span>
        <div className="clock-widget">
          <span>
            🕒 Czas: <strong id="live-clock">{now.toLocaleTimeString('pl-PL')}</strong>
          </span>
          <span className="divider">|</span>
          <span id="sunset-timer">
            {sunStatus.prefix}
            <strong>{sunStatus.duration}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

export default TopBar;

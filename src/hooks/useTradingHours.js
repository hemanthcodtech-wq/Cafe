import { useEffect, useState } from 'react';
import { evaluateTradingStatus, tradingHourOverrides } from '../data/tradingHours';

export function useTradingHours(overrides = tradingHourOverrides) {
  const [status, setStatus] = useState(() => evaluateTradingStatus(new Date(), overrides));

  useEffect(() => {
    const update = () => setStatus(evaluateTradingStatus(new Date(), overrides));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [overrides]);

  return status;
}

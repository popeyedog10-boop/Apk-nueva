/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { Player, Match, PaymentSummary } from '../types';
import { firebaseService } from '../services/firebaseService';

export function usePitchStore() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribePlayers: () => void = () => {};
    let unsubscribeMatches: () => void = () => {};
    let retryCount = 0;
    const maxRetries = 10;

    const setupStreams = () => {
      unsubscribePlayers = firebaseService.getTeamStream((updatedPlayers) => {
        if (updatedPlayers.length === 0 && retryCount === 0) {
          setPlayers([
            { id: '1', nombre: 'Marcus Rashford', posicion: 'Delantero', dorsal: '10', fotoUrl: 'https://images.unsplash.com/photo-1542156822-6924d1a71ace?q=80&w=200&h=200&auto=format&fit=crop', statusConfirmacion: true, deudaPendiente: 0, email: 'rashford.m@team.com' },
            { id: '2', nombre: 'Bruno Fernandes', posicion: 'Mediapunta', dorsal: '8', fotoUrl: '', statusConfirmacion: false, deudaPendiente: 1200 },
            { id: '3', nombre: 'Luke Shaw', posicion: 'Defensa', dorsal: '23', fotoUrl: '', statusConfirmacion: true, deudaPendiente: 0 },
            { id: '4', nombre: 'Alejandro Garnacho', posicion: 'Extremo', dorsal: '17', fotoUrl: '', statusConfirmacion: false, deudaPendiente: 1200 },
          ]);
        } else if (updatedPlayers.length > 0) {
          setPlayers(updatedPlayers);
        }
        setLoading(false);
      });

      unsubscribeMatches = firebaseService.getMatchesStream((updatedMatches) => {
        setMatches(updatedMatches);
      });

      // If both return dummy unsubscribes (because db is not ready), retry
      if ((unsubscribePlayers as any).isDummy && retryCount < maxRetries) {
        retryCount++;
        setTimeout(setupStreams, 1000);
      }
    };

    setupStreams();

    return () => {
      unsubscribePlayers();
      unsubscribeMatches();
    };
  }, []);

  const financialSummary = useMemo(() => {
    // Mocking cost total for the current match demo
    const costPerPlayer = 1200; // From user design example
    const totalRequired = 12; // From user design example
    const totalCost = costPerPlayer * totalRequired;
    
    const confirmedPlayers = players.filter(p => p.statusConfirmacion);
    const recaudado = confirmedPlayers.length * costPerPlayer;
    const progress = (recaudado / totalCost) * 100;
    const debt = totalCost - recaudado;

    return {
      totalCost,
      recaudado,
      progress,
      debt,
      confirmedCount: confirmedPlayers.length,
      totalRequired
    };
  }, [players]);

  const createMatch = async (matchData: Omit<Match, 'id'>) => {
    try {
      setLoading(true);
      await firebaseService.createMatch(matchData);
      setLoading(false);
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
    }
  };

  const togglePayment = async (playerId: string, currentStatus: boolean) => {
    try {
      await firebaseService.togglePaymentStatus(playerId, !currentStatus);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return {
    players,
    loading,
    error,
    financialSummary,
    createMatch,
    togglePayment,
    matches
  };
}

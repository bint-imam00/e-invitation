import React, { useState, useEffect } from 'react';
import { EventRegistrationService } from '../../../services/eventRegistrationService';
import Icon from '../../../components/AppIcon';

const CapacityIndicator = () => {
  const [stats, setStats] = useState({
    total: 500,
    registered: 0,
    remaining: 500
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load registration statistics
  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      try {
        const { data, error } = await EventRegistrationService?.getRegistrationStats();
        
        if (error) {
          setError(error?.message);
        } else if (data) {
          setStats(data);
        }
      } catch (err) {
        setError('Failed to load registration statistics');
      } finally {
        setLoading(false);
      }
    };

    loadStats();
    
    // Refresh stats every 30 seconds
    const interval = setInterval(loadStats, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const percentageFilled = stats?.total ? (stats?.registered / stats?.total) * 100 : 0;
  const isAlmostFull = percentageFilled > 80;
  const isFull = percentageFilled >= 100;

  return (
    <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
      <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
        <Icon name="Users" size={20} className="mr-2" />
        Disponibilité des Places
      </h3>

      {loading ? (
        <div className="space-y-3">
          <div className="h-4 bg-muted animate-pulse rounded"></div>
          <div className="flex justify-between">
            <div className="h-3 bg-muted animate-pulse rounded w-16"></div>
            <div className="h-3 bg-muted animate-pulse rounded w-16"></div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Places occupées</span>
              <span className="font-medium">
                {stats?.registered || 0} / {stats?.total || 500}
              </span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-300 ${
                  isFull
                    ? 'bg-destructive'
                    : isAlmostFull
                    ? 'bg-warning' :'bg-success'
                }`}
                style={{ width: `${Math.min(percentageFilled, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className={`text-2xl font-bold ${
                isFull ? 'text-destructive' : 'text-success'
              }`}>
                {stats?.remaining || 0}
              </div>
              <div className="text-xs text-muted-foreground">Places restantes</div>
            </div>
            
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-primary">
                {Math.round(percentageFilled)}%
              </div>
              <div className="text-xs text-muted-foreground">Taux d'occupation</div>
            </div>
          </div>

          {/* Status Message */}
          <div className={`p-3 rounded-lg border ${
            isFull
              ? 'bg-destructive/5 border-destructive/20 text-destructive'
              : isAlmostFull
              ? 'bg-warning/5 border-warning/20 text-warning' :'bg-success/5 border-success/20 text-success'
          }`}>
            <div className="flex items-center space-x-2">
              <Icon
                name={isFull ? 'XCircle' : isAlmostFull ? 'AlertTriangle' : 'CheckCircle'}
                size={16}
                className="flex-shrink-0"
              />
              <p className="text-sm font-medium">
                {isFull
                  ? 'Événement complet'
                  : isAlmostFull
                  ? 'Places limitées disponibles' :'Places disponibles'}
              </p>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-muted/50 border border-muted rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-muted-foreground flex-shrink-0" />
                <p className="text-xs text-muted-foreground">
                  Données en cache - {error}
                </p>
              </div>
            </div>
          )}

          {/* Real-time indicator */}
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <div className={`w-2 h-2 rounded-full ${
              loading ? 'bg-warning animate-pulse' : 'bg-success animate-pulse'
            }`}></div>
            <span>Mise à jour en temps réel</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CapacityIndicator;
import { useState, useMemo, useCallback } from 'react';
import {
  CALCULATOR_LIMITS,
  calculateNoShowMetrics,
} from '../utils/calculations';
import { validateCalculatorField } from '../utils/validation';

/**
 * Manages interactive calculator inputs, synchronized numeric/slider updates,
 * field validation, and memoized calculation results.
 */
export function useCalculator(initialDefaults) {
  const [inputs, setInputs] = useState(() => ({ ...initialDefaults }));
  const [hasCustomizedInputs, setHasCustomizedInputs] = useState(false);

  const updateField = useCallback((field, value) => {
    setHasCustomizedInputs(true);
    setInputs((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const applyDefaults = useCallback((nextDefaults, markAsUnedited = true) => {
    setInputs({ ...nextDefaults });
    if (markAsUnedited) {
      setHasCustomizedInputs(false);
    }
  }, []);

  const syncWithBusinessSwitch = useCallback(
    (nextDefaults) => {
      if (!hasCustomizedInputs) {
        setInputs({ ...nextDefaults });
      }
    },
    [hasCustomizedInputs]
  );

  const validationErrors = useMemo(() => {
    return {
      monthlyBookings: validateCalculatorField(inputs.monthlyBookings, {
        ...CALCULATOR_LIMITS.monthlyBookings,
        label: 'Monthly bookings',
      }),
      averageBookingValue: validateCalculatorField(inputs.averageBookingValue, {
        ...CALCULATOR_LIMITS.averageBookingValue,
        label: 'Average booking value',
      }),
      currentNoShowRate: validateCalculatorField(inputs.currentNoShowRate, {
        ...CALCULATOR_LIMITS.currentNoShowRate,
        label: 'Current no-show rate',
      }),
      appointmentDurationMinutes: validateCalculatorField(
        inputs.appointmentDurationMinutes,
        {
          ...CALCULATOR_LIMITS.appointmentDurationMinutes,
          label: 'Appointment duration',
        }
      ),
      targetNoShowRate: validateCalculatorField(inputs.targetNoShowRate, {
        ...CALCULATOR_LIMITS.targetNoShowRate,
        label: 'Target no-show rate',
      }),
    };
  }, [inputs]);

  const results = useMemo(() => calculateNoShowMetrics(inputs), [inputs]);

  return {
    inputs,
    results,
    validationErrors,
    hasCustomizedInputs,
    updateField,
    applyDefaults,
    syncWithBusinessSwitch,
  };
}

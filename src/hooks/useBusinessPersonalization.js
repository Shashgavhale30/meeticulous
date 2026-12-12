import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  DEFAULT_BUSINESS_TYPE_ID,
  getBusinessProfile,
} from '../data/businessTypes';
import {
  CALCULATOR_METRICS,
  DEFAULT_SELECTED_METRICS,
} from '../data/calculatorMetrics';
import { parseShareUrl } from '../utils/exportReport';

const STORAGE_KEY = 'meeticulous_noshow_personalization_v1';

const VALID_METRIC_IDS = new Set(CALCULATOR_METRICS.map((m) => m.id));

function loadSessionState() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const metrics = Array.isArray(parsed.selectedMetrics)
      ? parsed.selectedMetrics.filter((id) => VALID_METRIC_IDS.has(id))
      : null;
    return {
      businessTypeId:
        typeof parsed.businessTypeId === 'string'
          ? parsed.businessTypeId
          : DEFAULT_BUSINESS_TYPE_ID,
      customBusinessName:
        typeof parsed.customBusinessName === 'string'
          ? parsed.customBusinessName
          : '',
      selectedMetrics:
        metrics && metrics.length > 0 ? metrics : [...DEFAULT_SELECTED_METRICS],
    };
  } catch {
    return null;
  }
}

/**
 * Manages business-type personalization and customizable metric visibility,
 * persisted in sessionStorage for the current visit.
 */
export function useBusinessPersonalization() {
  const initial = useMemo(() => loadSessionState(), []);
  const urlOverride = useMemo(
    () => (typeof window !== 'undefined' ? parseShareUrl(window.location.search) : null),
    []
  );

  const [businessTypeId, setBusinessTypeId] = useState(
    urlOverride?.businessTypeId || initial?.businessTypeId || DEFAULT_BUSINESS_TYPE_ID
  );
  const [customBusinessName, setCustomBusinessName] = useState(
    urlOverride?.customBusinessName || initial?.customBusinessName || ''
  );
  const [selectedMetrics, setSelectedMetrics] = useState(
    initial?.selectedMetrics || [...DEFAULT_SELECTED_METRICS]
  );
  const [minMetricNotice, setMinMetricNotice] = useState(false);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          businessTypeId,
          customBusinessName,
          selectedMetrics,
        })
      );
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [businessTypeId, customBusinessName, selectedMetrics]);

  const businessProfile = useMemo(
    () => getBusinessProfile(businessTypeId, customBusinessName),
    [businessTypeId, customBusinessName]
  );

  const toggleMetric = useCallback((metricId) => {
    setSelectedMetrics((prev) => {
      const exists = prev.includes(metricId);
      if (exists) {
        if (prev.length <= 1) {
          setMinMetricNotice(true);
          return prev;
        }
        setMinMetricNotice(false);
        return prev.filter((id) => id !== metricId);
      }
      setMinMetricNotice(false);
      return [...prev, metricId];
    });
  }, []);

  const restoreDefaultMetrics = useCallback(() => {
    setMinMetricNotice(false);
    setSelectedMetrics([...businessProfile.recommendedMetrics]);
  }, [businessProfile.recommendedMetrics]);

  const selectAllMetrics = useCallback(() => {
    setMinMetricNotice(false);
    setSelectedMetrics(CALCULATOR_METRICS.map((m) => m.id));
  }, []);

  const clearNotice = useCallback(() => setMinMetricNotice(false), []);

  return {
    businessTypeId,
    setBusinessTypeId,
    customBusinessName,
    setCustomBusinessName,
    urlInputOverrides: urlOverride?.inputs || null,
    businessProfile,
    selectedMetrics,
    toggleMetric,
    restoreDefaultMetrics,
    selectAllMetrics,
    minMetricNotice,
    clearNotice,
  };
}

import Navbar from '../components/Navbar/Navbar';
import HeroSection from '../components/HeroSection/HeroSection';
import BusinessTypeSelector from '../components/BusinessTypeSelector/BusinessTypeSelector';
import CalculatorSection from '../components/CalculatorSection/CalculatorSection';
import BusinessInsightSection from '../components/BusinessInsightSection/BusinessInsightSection';
import MeeticulousBenefits from '../components/MeeticulousBenefits/MeeticulousBenefits';
import FeatureRequestForm from '../components/FeatureRequestForm/FeatureRequestForm';
import FAQSection from '../components/FAQSection/FAQSection';
import CTASection from '../components/CTASection/CTASection';
import Footer from '../components/Footer/Footer';
import ReportSection from '../components/ReportSection/ReportSection';
import MobileResultsBar from '../components/MobileResultsBar/MobileResultsBar';
import { useBusinessPersonalization } from '../hooks/useBusinessPersonalization';
import { useCalculator } from '../hooks/useCalculator';
import { getBusinessProfile } from '../data/businessTypes';

export default function NoShowCalculator() {
  const {
    businessTypeId,
    setBusinessTypeId,
    customBusinessName,
    setCustomBusinessName,
    urlInputOverrides,
    businessProfile,
    selectedMetrics,
    toggleMetric,
    restoreDefaultMetrics,
    selectAllMetrics,
    minMetricNotice,
    clearNotice,
  } = useBusinessPersonalization();

  const initialInputs = urlInputOverrides
    ? { ...businessProfile.defaults, ...urlInputOverrides }
    : businessProfile.defaults;

  const {
    inputs,
    results,
    validationErrors,
    hasCustomizedInputs,
    updateField,
    applyDefaults,
    syncWithBusinessSwitch,
  } = useCalculator(initialInputs);

  const handleSelectBusiness = (nextId) => {
    setBusinessTypeId(nextId);
    const nextProfile = getBusinessProfile(nextId, customBusinessName);
    syncWithBusinessSwitch(nextProfile.defaults);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#FBF5F3] text-[#2B0A14]">
      <Navbar />

      <main id="content" className="flex-1">
        <HeroSection businessProfile={businessProfile} results={results} />

        <BusinessTypeSelector
          selectedId={businessTypeId}
          customBusinessName={customBusinessName}
          onSelectBusiness={handleSelectBusiness}
          onCustomNameChange={setCustomBusinessName}
        />

        <CalculatorSection
          businessProfile={businessProfile}
          inputs={inputs}
          results={results}
          validationErrors={validationErrors}
          hasCustomizedInputs={hasCustomizedInputs}
          onUpdateField={updateField}
          onApplyDefaults={applyDefaults}
          selectedMetrics={selectedMetrics}
          onToggleMetric={toggleMetric}
          onRestoreDefaultMetrics={restoreDefaultMetrics}
          onSelectAllMetrics={selectAllMetrics}
          minMetricNotice={minMetricNotice}
          onDismissNotice={clearNotice}
        />

        <ReportSection
          businessProfile={businessProfile}
          businessTypeId={businessTypeId}
          customBusinessName={customBusinessName}
          inputs={inputs}
          selectedMetrics={selectedMetrics}
          results={results}
        />

        <BusinessInsightSection
          businessProfile={businessProfile}
          results={results}
        />

        <MeeticulousBenefits />

        <FeatureRequestForm />

        <FAQSection />

        <CTASection businessProfile={businessProfile} results={results} />
      </main>

      <Footer />

      <MobileResultsBar results={results} />
    </div>
  );
}

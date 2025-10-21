'use client';

import React, { useState } from 'react';
import OnboardingStage1 from '../../../../components/onBoarding/components/OnboardingStage1';
import OnboardingStage2 from '../../../../components/onBoarding/components/OnboardingStage2';
import OnboardingStage3 from '../../../../components/onBoarding/components/OnboardingStage3';
import CompleteStage from '../../../../components/onBoarding/components/CompleteStage';

export default function OnboardingStagesPage() {
  const [stage, setStage] = useState(1);
  const [industry, setIndustry] = useState('');
  const [useOwnDb, setUseOwnDb] = useState<boolean | null>(null);
  const [dbType, setDbType] = useState('');
  const [connection, setConnection] = useState({
    connectionString: '',
    dbName: '',
    username: '',
    password: '',
  });
  const [domain, setDomain] = useState('');
  const [dnsType, setDnsType] = useState('');
  const [dnsName, setDnsName] = useState('');
  const [dnsPointsTo, setDnsPointsTo] = useState('');
  const [dnsProviders, setDnsProviders] = useState<string[]>([]);
  const [verifying, setVerifying] = useState(false);
  const [progress, setProgress] = useState(30);
  const [showComplete, setShowComplete] = useState(false);
  console.log(verifying, 'verifying');
  const handleCancel = () => {
    setStage(1);
    setIndustry('');
    setUseOwnDb(null);
    setDbType('');
    setConnection({ connectionString: '', dbName: '', username: '', password: '' });
    setDomain('');
    setDnsType('');
    setDnsName('');
    setDnsPointsTo('');
    setDnsProviders([]);
    setVerifying(false);
    setProgress(30);
  };

  const handleNext = () => {
    if (stage === 3) {
      setShowComplete(true);
      setVerifying(true);
      let prog = 30;
      setProgress(prog);
      const interval = setInterval(() => {
        prog += 20;
        setProgress(prog);
        if (prog >= 100) {
          clearInterval(interval);
          setVerifying(false);
        }
      }, 800);
    } else {
      setStage(stage + 1);
    }
  };

  const handleBack = () => {
    if (stage > 1) setStage(stage - 1);
  };

  const handleDnsProviderChange = (provider: string) => {
    setDnsProviders(prev =>
      prev.includes(provider)
        ? prev.filter(p => p !== provider)
        : [...prev, provider]
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA]">
      {showComplete ? (
        <CompleteStage 
          domain={domain} 
          progress={progress} 
          onBack={() => setShowComplete(false)}
          onCancel={handleCancel}
        />
      ) : (
        <>
          {stage === 1 && (<OnboardingStage1 value={industry} onChange={setIndustry} onNext={() => setStage(2)} onCancel={handleCancel}/>)}
          {stage === 2 && (<OnboardingStage2 useOwnDb={useOwnDb} onDbChange={setUseOwnDb} onNext={() => setStage(3)} onBack={handleBack}
              onCancel={handleCancel}
              dbType={dbType}
              onDbTypeChange={setDbType}
              connection={connection}
              onConnectionChange={(field: string, val: string) => setConnection(prev => ({ ...prev, [field]: val }))}
            />
          )}
          {stage === 3 && (<OnboardingStage3 domain={domain} onDomainChange={setDomain} dnsType={dnsType} onDnsTypeChange={setDnsType}
              dnsName={dnsName}
              onDnsNameChange={setDnsName}
              dnsPointsTo={dnsPointsTo}
              onDnsPointsToChange={setDnsPointsTo}
              dnsProviders={dnsProviders}
              onDnsProviderChange={handleDnsProviderChange}
              onNext={handleNext}
              onBack={handleBack}
              onCancel={handleCancel}
              verifying={false}
              progress={progress}
            />
          )}
        </>
      )}
    </div>
  );
}

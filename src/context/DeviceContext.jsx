import { createContext, useContext, useState, useEffect } from 'react';

const DeviceContext = createContext();

const STORAGE_KEY = 'drivelah_device_data';
const SUBSCRIPTION_STORAGE_KEY = 'drivelah_subscription_data';

const DEFAULT_DEVICE_TYPES = [
  { id: 1, name: 'Primary GPS' },
  { id: 2, name: 'Secondary GPS' },
  { id: 3, name: 'Drive mate Go' },
  { id: 4, name: 'Lockbox' },
];

const getInitialDevices = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error parsing stored data:', error);
    }
  }

  return DEFAULT_DEVICE_TYPES.map(deviceType => ({
    id: deviceType.id,
    deviceType: deviceType.name,
    serialNumber: '',
    bringingOwnDevice: deviceType.id === 1 || deviceType.id === 2,
    imageUrl: null,
    imageName: null,
  }));
};

const getInitialSubscription = () => {
  const stored = localStorage.getItem(SUBSCRIPTION_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error parsing subscription data:', error);
    }
  }

  return {
    selectedPlan: null,
    addOns: {
      byoSecondaryGPS: false,
      betweenTripInsurance: false,
    },
  };
};

export const DeviceProvider = ({ children }) => {
  const [devices, setDevices] = useState(getInitialDevices);
  const [subscription, setSubscription] = useState(getInitialSubscription);
  const [currentStep, setCurrentStep] = useState('subscription');
  const [completedSteps, setCompletedSteps] = useState(
    new Set([
      'location',
      'about',
      'features',
      'rules',
      'pricing',
      'promotion',
      'pictures',
      'insurance',
    ])
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
    } catch (error) {
      console.error('Error saving devices to localStorage:', error);
    }
  }, [devices]);

  useEffect(() => {
    try {
      localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(subscription));
    } catch (error) {
      console.error('Error saving subscription to localStorage:', error);
    }
  }, [subscription]);

  const updateDevice = (deviceId, updates) => {
    setDevices(prevDevices =>
      prevDevices.map(device => (device.id === deviceId ? { ...device, ...updates } : device))
    );
  };

  const toggleBringOwnDevice = deviceId => {
    setDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId
          ? { ...device, bringingOwnDevice: !device.bringingOwnDevice }
          : device
      )
    );
  };

  const uploadDeviceImage = (deviceId, file) => {
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    updateDevice(deviceId, {
      imageUrl,
      imageName: file.name,
    });
  };

  const clearDeviceImage = deviceId => {
    const device = devices.find(d => d.id === deviceId);
    if (device?.imageUrl) {
      URL.revokeObjectURL(device.imageUrl);
    }
    updateDevice(deviceId, {
      imageUrl: null,
      imageName: null,
    });
  };

  const selectPlan = planId => {
    setSubscription(prev => ({ ...prev, selectedPlan: planId }));
  };

  const toggleAddOn = addOnKey => {
    setSubscription(prev => ({
      ...prev,
      addOns: {
        ...prev.addOns,
        [addOnKey]: !prev.addOns[addOnKey],
      },
    }));
  };

  const navigateToNextStep = () => {
    if (currentStep === 'subscription') {
      setCompletedSteps(prev => new Set([...prev, 'subscription']));
      setCurrentStep('device');
    } else if (currentStep === 'device') {
      setCompletedSteps(prev => new Set([...prev, 'device']));
      setCurrentStep('easy-access');
    }
  };

  const value = {
    devices,
    subscription,
    currentStep,
    completedSteps,
    updateDevice,
    toggleBringOwnDevice,
    uploadDeviceImage,
    clearDeviceImage,
    selectPlan,
    toggleAddOn,
    navigateToNextStep,
    setCurrentStep,
  };

  return <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>;
};

export const useDeviceContext = () => {
  const context = useContext(DeviceContext);
  if (!context) {
    throw new Error('useDeviceContext must be used within a DeviceProvider');
  }
  return context;
};

import { useState } from 'react';
import { useDeviceContext } from '../context/DeviceContext';
import Header from './Header';
import Sidebar from './Sidebar';
import Subscription from './Subscription';
import DeviceManagement from './DeviceManagement';
import EasyAccess from './EasyAccess';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currentStep, navigateToNextStep } = useDeviceContext();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Menu items for mobile dropdown
  const menuItems = [
    { id: 'location', label: 'Location' },
    { id: 'about', label: 'About' },
    { id: 'features', label: 'Features' },
    { id: 'rules', label: 'Rules' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'promotion', label: 'Promotion' },
    { id: 'pictures', label: 'Pictures' },
    { id: 'insurance', label: 'Insurance' },
    { id: 'subscription', label: 'Subscription' },
    { id: 'device', label: 'Device' },
    { id: 'easy-access', label: 'Easy Access' },
  ];

  // Determine if we should show the Next button
  const showNextButton = currentStep === 'device' || currentStep === 'subscription';

  // Determine if Next button should be disabled
  const isNextDisabled = currentStep === 'easy-access';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuToggle={toggleMobileMenu} isMobileMenuOpen={isMobileMenuOpen} />

      {/* Mobile Dropdown - Below Header */}
      <div className="lg:hidden bg-gray-50 px-4 py-3">
        <div className="relative">
          <select
            value={currentStep}
            className="w-full h-[54px] px-4 py-2 border border-[#E6E6E6] rounded-lg text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-primary bg-white appearance-none text-[20px] font-museo"
            style={{ paddingRight: '3rem' }}
          >
            {menuItems.map(item => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          {/* Custom Chevron Icon */}
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <svg
              className="w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex lg:ml-[330px] 3xl:ml-[310px]">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block lg:mt-10">
          <Sidebar isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
        </div>

        {/* Main Content */}
        <main className="flex-1 w-full lg:min-h-[calc(100vh-4rem)]">
          {currentStep === 'subscription' && <Subscription />}
          {currentStep === 'device' && <DeviceManagement />}
          {currentStep === 'easy-access' && <EasyAccess />}
        </main>
      </div>

      {/* Global Next Button - Sticky at bottom */}
      {showNextButton && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
          <div className="px-4 py-4 lg:px-36 flex justify-center lg:justify-end">
            <button
              onClick={navigateToNextStep}
              disabled={isNextDisabled}
              className="w-full lg:w-auto px-8 lg:px-28 py-3 bg-yellow-300 hover:bg-yellow-400 text-gray-800 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;

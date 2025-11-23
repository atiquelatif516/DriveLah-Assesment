import DeviceCard from '../components/DeviceCard';
import { useDeviceContext } from '../context/DeviceContext';

const DeviceManagement = () => {
  const { devices } = useDeviceContext();

  return (
    <div className="min-h-screen bg-gray-50 py-4 lg:pt-16 lg:pb-32 pb:24">
      <div className="w-full lg:max-w-3xl 3xl:max-w-[1090px] px-4 lg:px-6">
        {/* White Card Container for Desktop only - No card on mobile */}
        <div className="lg:bg-white lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200">
          {/* Page Header with separator */}
          <div className="px-0 lg:px-6 pt-0 lg:pt-4 pb-4 lg:pb-6 lg:border-b border-gray-200">
            <h1
              className="text-[28px] lg:text-xl 3xl:text-[32px] font-bold text-[#026786] font-museo"
              style={{ lineHeight: '1.4', letterSpacing: '-0.03125rem' }}
            >
              Device management
            </h1>
            <p
              className="text-[18px] lg:text-base 3xl:text-xl text-gray-900 font-museo font-medium mt-1"
              style={{ lineHeight: '1.5' }}
            >
              Add details of the device, if any already installed on your car. If none, then
              continue to next step.
            </p>
          </div>

          {/* Device Cards */}
          <div className="px-0 lg:px-8">
            {devices.map((device, index) => (
              <DeviceCard key={device.id} device={device} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceManagement;

import { CheckIcon } from '../assets/icons';
import { useDeviceContext } from '../context/DeviceContext';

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

const Sidebar = ({ isOpen, onClose }) => {
  const { currentStep, completedSteps } = useDeviceContext();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static top-0 left-0 h-screen
          w-40 lg:w-[150px] 3xl:w-[200px] bg-gray-50
          transition-transform duration-300 ease-in-out z-40
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <nav className="py-14 h-full overflow-y-auto pl-4 pr-0">
          <div className="space-y-2 3xl:space-y-3">
            {menuItems.map(item => {
              const isActive = item.id === currentStep;
              const isCompleted = completedSteps.has(item.id);

              return (
                <button
                  key={item.id}
                  className={`
                    flex items-center w-full text-left py-3 3xl:pr-2 pr-8
                    transition-colors relative font-museo
                    ${
                      isActive
                        ? 'font-black border-l-4 border-[#00A3AD] pl-3 -ml-4 text-[#00A3AD]'
                        : isCompleted
                          ? 'font-bold text-[#026786]'
                          : 'font-medium text-gray-400'
                    }
                    3xl:text-[22px]
                  `}
                  onClick={() => {
                    // Close mobile menu when item is clicked
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }}
                >
                  <span className="text-sm 3xl:text-[22px] flex-1 whitespace-nowrap">
                    {item.label}
                  </span>
                  {isCompleted && (
                    <div className="absolute right-0 w-5 h-5 bg-[#026786] rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckIcon className="w-3 h-3 3xl:w-4 3xl:h-4 text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;

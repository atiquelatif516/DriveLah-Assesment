import { useDeviceContext } from '../context/DeviceContext';
import { useRef } from 'react';

const Subscription = () => {
  const { subscription, selectPlan, toggleAddOn } = useDeviceContext();
  const cardNumberRef = useRef(null);
  const monthYearRef = useRef(null);
  const cvcRef = useRef(null);

  const plans = [
    {
      id: 'just-mates',
      name: 'Just mates',
      price: 'Free',
      features: [
        { text: 'Bring your own GPS', icon: 'location' },
        { text: 'Mileage reporting to be done by you', icon: 'automate' },
        { text: 'In-person key handover to guests', icon: 'key' },
      ],
    },
    {
      id: 'good-mates',
      name: 'Good mates',
      price: '$10',
      period: '/month',
      features: [
        { text: 'Primary GPS included', icon: 'location' },
        { text: 'Automated mileage calculations', icon: 'automate' },
        { text: 'In-person key handover to guests', icon: 'key' },
      ],
    },
    {
      id: 'best-mates',
      name: 'Best mates',
      price: '$30',
      period: '/month',
      features: [
        { text: 'Keyless access technology', icon: 'location' },
        { text: 'Automated mileage calculations', icon: 'automate' },
        { text: 'Remote handover to guests', icon: 'key' },
      ],
    },
  ];

  const addOns = [
    {
      id: 'byoSecondaryGPS',
      name: 'BYO secondary GPS - $5/month',
      key: 'byoSecondaryGPS',
      disabled: false,
    },
    {
      id: 'betweenTripInsurance',
      name: 'Between trip insurance',
      subtitle: 'Coming soon',
      key: 'betweenTripInsurance',
      disabled: true,
    },
  ];

  const LocationIcon = () => (
    <svg
      className="w-4 h-4 text-primary flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const AutomateIcon = () => (
    <svg
      className="w-4 h-4 text-primary flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );

  const KeyIcon = () => (
    <svg
      className="w-4 h-4 text-primary flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
      />
    </svg>
  );

  const getIcon = iconName => {
    switch (iconName) {
      case 'location':
        return <LocationIcon />;
      case 'automate':
        return <AutomateIcon />;
      case 'key':
        return <KeyIcon />;
      default:
        return null;
    }
  };

  const handleCardNumberChange = e => {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;

    if (value.length <= 16) {
      e.target.value = formattedValue;

      if (value.length === 16) {
        monthYearRef.current?.focus();
      }
    }
  };

  const handleMonthYearChange = e => {
    let value = e.target.value.replace(/\//g, ''); // Remove slashes

    if (value.length <= 4) {
      if (value.length >= 2) {
        e.target.value = value.slice(0, 2) + '/' + value.slice(2);
      } else {
        e.target.value = value;
      }

      if (value.length === 4) {
        cvcRef.current?.focus();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-4 lg:pt-16 lg:pb-32 pb:24">
      <div className="w-full lg:max-w-3xl 3xl:max-w-[1090px] px-4 lg:px-6">
        <div className="lg:bg-white lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200">
          <div className="px-0 lg:px-6 pt-0 lg:pt-4 pb-4 lg:pb-6 lg:border-b border-gray-200">
            <h1
              className="text-[28px] lg:text-xl 3xl:text-[32px] font-bold text-[#026786] font-museo"
              style={{ lineHeight: '1.4', letterSpacing: '-0.03125rem' }}
            >
              Subscription plan
            </h1>
            <p
              className="text-[18px] lg:text-base 3xl:text-xl text-gray-900 font-museo font-medium mt-1"
              style={{ lineHeight: '1.5' }}
            >
              Select the ideal subscription plan for your listing.
            </p>
          </div>

          <div className="px-0 lg:px-6 py-6">
            <h2 className="text-[20px] lg:text-lg 3xl:text-[22px] font-medium text-gray-800 mb-4 font-museo">
              Select your plan
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {plans.map(plan => (
                <button
                  key={plan.id}
                  onClick={() => selectPlan(plan.id)}
                  className={`
                    relative p-4 rounded-lg border-2 transition-all text-left flex flex-col
                    ${
                      subscription.selectedPlan === plan.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-300 bg-white hover:border-primary/50'
                    }
                  `}
                >
                  <h3 className="text-xl font-normal text-gray-800 mb-4 font-museo">{plan.name}</h3>

                  <ul className="space-y-1 flex-1 mb-4">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-[15px] text-gray-600">
                        {getIcon(feature.icon)}
                        <span className="font-museo">{feature.text}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <span className="text-xl font-bold text-[#026786] font-museo">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-sm text-primary font-museo">{plan.period}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="-mx-0 lg:-mx-6 border-t border-gray-200 mb-6"></div>

            <h2 className="text-base lg:text-lg 3xl:text-[22px] font-medium text-gray-800 mb-4 font-museo">
              Select add-ons for your subscription
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {addOns.map(addOn => (
                <div
                  key={addOn.id}
                  className={`relative flex items-center justify-between h-[54px] px-4 bg-white border border-gray-300 rounded-lg ${
                    addOn.disabled ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'
                  }`}
                >
                  {addOn.subtitle && (
                    <span className="absolute -top-3 left-4 bg-[#E8E8E8] text-black text-[12px] px-2 py-1 rounded font-museo">
                      {addOn.subtitle}
                    </span>
                  )}

                  <p className="text-base lg:text-base 3xl:text-[20px] font-museo text-[#026786]">
                    {addOn.name}
                  </p>

                  <button
                    onClick={() => !addOn.disabled && toggleAddOn(addOn.key)}
                    disabled={addOn.disabled}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      subscription.addOns[addOn.key]
                        ? 'border-primary bg-primary'
                        : 'border-gray-300 bg-white'
                    } ${addOn.disabled ? 'cursor-not-allowed' : ''}`}
                  >
                    {subscription.addOns[addOn.key] && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="-mx-0 lg:-mx-6 border-t border-gray-200 mb-6"></div>

            <h2 className="text-base lg:text-lg 3xl:text-[22px] font-medium text-gray-800 mb-4 font-museo">
              Add card details
            </h2>

            <div className="mb-6 max-w-full lg:max-w-[60%]">
              <div className="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-3 border border-gray-300 rounded-lg bg-white">
                <svg
                  className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2" />
                  <path d="M2 10h20" strokeWidth="2" />
                </svg>

                <input
                  ref={cardNumberRef}
                  type="text"
                  placeholder="1234 5678 1234 5678"
                  maxLength="19"
                  onInput={handleCardNumberChange}
                  className="flex-1 outline-none text-sm lg:text-base 3xl:text-[18px] text-gray-800 font-museo placeholder:text-[#B2B2B2] min-w-0"
                />

                <input
                  ref={monthYearRef}
                  type="text"
                  placeholder="MM/YY"
                  maxLength="5"
                  onInput={handleMonthYearChange}
                  className="w-16 lg:w-20 outline-none text-sm lg:text-base 3xl:text-[18px] text-gray-800 font-museo placeholder:text-[#B2B2B2]"
                />

                <input
                  ref={cvcRef}
                  type="text"
                  placeholder="CVC"
                  maxLength="3"
                  className="w-12 lg:w-16 outline-none text-sm lg:text-base 3xl:text-[18px] text-gray-800 font-museo placeholder:text-[#B2B2B2]"
                />
              </div>

              <p className="text-[15px] lg:text-sm 3xl:text-[15px] text-[#B2B2B2] font-museo mt-2">
                You will not be charged right now. Subscription will only start once your listing is
                published and live.
              </p>
            </div>

            <div className="-mx-0 lg:-mx-6 border-t border-gray-200 mb-6"></div>

            <div className="text-lg lg:text-lg 3xl:text-[20px] font-museo">
              <span className="text-gray-800">Learn more about the plans here - </span>
              <a href="#" className="text-primary font-bold hover:underline underline">
                What is the right plan for me?
              </a>
            </div>

            <p className="text-base lg:text-lg 3xl:text-[20px] text-gray-800 font-museo mt-2">
              You will be able to switch between plans easily later as well. Speak to our host
              success team if you need any clarifications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;

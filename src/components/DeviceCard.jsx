import { useRef } from 'react';
import Toggle from './Toggle';
import { useDeviceContext } from '../context/DeviceContext';
import { validateImageFile } from '../utils/validation';

const DeviceCard = ({ device, index }) => {
  const { updateDevice, toggleBringOwnDevice, uploadDeviceImage, clearDeviceImage } =
    useDeviceContext();
  const fileInputRef = useRef(null);

  const handleSerialNumberChange = e => {
    updateDevice(device.id, { serialNumber: e.target.value });
  };

  const handleImageUpload = e => {
    const file = e.target.files?.[0];
    if (file) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        alert(validation.error);
        return;
      }

      uploadDeviceImage(device.id, file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const showSerialNumber = device.bringingOwnDevice;
  const showImageUpload = device.bringingOwnDevice;

  return (
    <div className="border-b border-gray-200 py-4 lg:py-6 first:pt-4 lg:first:pt-6 -mx-0 lg:-mx-8 px-0 lg:px-8">
      <h3 className="text-[22px] lg:text-lg 3xl:text-[22px] font-semibold 3xl:font-medium text-gray-700 mb-4 font-museo">
        Device {index + 1}
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-[16px] lg:text-sm 3xl:text-base font-medium 3xl:font-light text-gray-600 mb-2 font-museo">
              Device type
            </label>
            <input
              type="text"
              value={device.deviceType}
              readOnly
              className="w-full h-[54px] px-3 lg:px-4 py-2 lg:py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 cursor-not-allowed text-[20px] lg:text-base 3xl:text-xl font-museo font-medium"
            />
          </div>

          {/* Serial Number - Show only if bringing own device */}
          {showSerialNumber && (
            <div>
              <label className="block text-[16px] lg:text-sm 3xl:text-base font-medium 3xl:font-light text-gray-600 mb-2 font-museo">
                Serial number
              </label>
              <input
                type="text"
                value={device.serialNumber}
                onChange={handleSerialNumberChange}
                placeholder="Enter the serial number of the device"
                className="w-full h-[54px] px-3 lg:px-4 py-2 lg:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-gray-400 text-[20px] lg:text-base 3xl:text-xl 3xl:placeholder:text-xl font-museo font-medium bg-white"
              />
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          {/* Bringing Own Device Toggle */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <label className="block text-[20px] lg:text-sm 3xl:text-xl font-medium text-gray-800 mb-1 font-museo">
                Bringing your own device?
              </label>
            </div>
            <Toggle
              enabled={device.bringingOwnDevice}
              onChange={() => toggleBringOwnDevice(device.id)}
            />
          </div>
          <div>
            <p className="text-base text-gray-500 leading-relaxed font-museo font-medium">
              Toggle this on if you&apos;re bringing your own device. Leave it off if Drive mate is
              to provide the device.
            </p>
          </div>

          {/* Image Upload - Show only if NOT bringing own device */}
          {showImageUpload && (
            <div>
              <label className="block text-[16px] lg:text-sm 3xl:text-base font-medium 3xl:font-light text-gray-600 mb-2 font-museo">
                Upload an image of the the device
              </label>

              {device.imageUrl ? (
                <div className="relative group">
                  <img
                    src={device.imageUrl}
                    alt={`${device.deviceType} preview`}
                    className="w-full h-32 object-cover rounded-lg border border-gray-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center">
                    <button
                      onClick={() => clearDeviceImage(device.id)}
                      className="opacity-0 group-hover:opacity-100 bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-all"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-gray-500 truncate">{device.imageName}</p>
                </div>
              ) : (
                <button
                  onClick={handleUploadClick}
                  className="w-full lg:w-3/4 h-40 lg:h-40 border-2 border-gray-300 rounded-lg hover:border-primary transition-all flex flex-col items-center justify-center gap-2 group bg-white"
                >
                  {/* <UploadIcon className="w-8 h-8 text-gray-400 group-hover:text-primary transition-colors" /> */}
                  <span className="text-sm 3xl:text-base underline font-medium text-primary">
                    Click to upload
                  </span>
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeviceCard;

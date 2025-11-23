import { DeviceProvider } from './context/DeviceContext';
import Layout from './components/Layout';

function App() {
  return (
    <DeviceProvider>
      <Layout />
    </DeviceProvider>
  );
}

export default App;

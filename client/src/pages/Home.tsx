import CasioWatch from '@/components/CasioWatch';

const Home = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Casio F-91W Digital Watch
        </h1>
        <CasioWatch />
        <div className="mt-8 text-sm text-gray-600 max-w-md mx-auto">
          <p className="mb-2">
            <strong>MODE:</strong> Switch between TIME, STOPWATCH, and ALARM
          </p>
          <p className="mb-2">
            <strong>ST/SP:</strong> In TIME mode toggles 12/24H, in STOPWATCH starts/stops
          </p>
          <p className="mb-2">
            <strong>RESET:</strong> Resets stopwatch or toggles alarm on/off
          </p>
          <p>
            <strong>LIGHT:</strong> Activates LCD backlight for 2 seconds
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

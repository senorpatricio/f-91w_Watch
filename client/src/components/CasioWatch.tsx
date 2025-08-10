import { useWatch } from '@/hooks/useWatch';

const CasioWatch = () => {
  const {
    state,
    formatTime,
    formatDate,
    formatStopwatch,
    getAmPm,
    switchMode,
    startStop,
    reset,
    toggleLight,
  } = useWatch();

  return (
    <div className="relative">
      {/* Watch Case */}
      <div 
        className="watch-case-shadow relative rounded-lg p-4"
        style={{
          backgroundColor: 'var(--watch-case)',
          width: '320px',
          height: '420px'
        }}
      >
        
        {/* Top Buttons Area */}
        <div className="absolute -top-1 left-8 right-8 flex justify-between items-center h-4">
          <div className="text-gray-400 text-xs font-bold tracking-wider">CASIO</div>
          <div className="text-gray-400 text-xs">F-91W</div>
        </div>
        
        {/* Left Side Buttons */}
        <div className="absolute left-0 top-20 flex flex-col gap-8">
          <button 
            className="watch-button px-1 py-2 text-xs font-bold rounded-r-sm mode-indicator text-gray-300"
            style={{ backgroundColor: 'var(--watch-button)' }}
            onClick={switchMode}
          >
            MODE
          </button>
          
          <button 
            className="watch-button px-1 py-2 text-xs font-bold rounded-r-sm mode-indicator text-gray-300"
            style={{ backgroundColor: 'var(--watch-button)' }}
            onClick={toggleLight}
          >
            LIGHT
          </button>
        </div>
        
        {/* Right Side Buttons */}
        <div className="absolute right-0 top-20 flex flex-col gap-8">
          <button 
            className="watch-button px-1 py-2 text-xs font-bold rounded-l-sm mode-indicator text-gray-300"
            style={{ backgroundColor: 'var(--watch-button)' }}
            onClick={startStop}
          >
            ST/SP
          </button>
          
          <button 
            className="watch-button px-1 py-2 text-xs font-bold rounded-l-sm mode-indicator text-gray-300"
            style={{ backgroundColor: 'var(--watch-button)' }}
            onClick={reset}
          >
            RESET
          </button>
        </div>
        
        {/* Main LCD Display */}
        <div 
          className={`mx-4 mt-12 mb-8 p-4 rounded border border-gray-400 relative lcd-flicker ${
            state.isLightOn ? 'lcd-backlight' : ''
          }`}
          style={{
            backgroundColor: state.isLightOn ? 'var(--watch-light)' : 'var(--watch-lcd)',
            height: '280px',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          
          {/* Top Status Indicators */}
          <div 
            className="flex justify-between items-center mb-2"
            style={{ color: 'var(--watch-text)' }}
          >
            <div className="text-xs font-bold mode-indicator">
              {state.currentMode}
            </div>
            <div className="text-xs flex gap-2">
              <span className="mode-indicator">
                {state.is24Hour ? '24H' : '12H'}
              </span>
              {state.alarmSet && (
                <span className="mode-indicator">AL</span>
              )}
            </div>
          </div>
          
          {/* Main Time Display */}
          <div className="text-center mb-4">
            <div 
              className="lcd-digit text-4xl font-bold leading-none"
              style={{ color: 'var(--watch-text)' }}
            >
              {formatTime(state.currentTime, state.is24Hour)}
            </div>
            {!state.is24Hour && (
              <div 
                className="lcd-digit text-sm mt-1"
                style={{ color: 'var(--watch-text)' }}
              >
                {getAmPm(state.currentTime)}
              </div>
            )}
          </div>
          
          {/* Date Display */}
          <div className="text-center mb-4">
            <div 
              className="lcd-digit text-lg"
              style={{ color: 'var(--watch-text)' }}
            >
              {formatDate(state.currentTime)}
            </div>
          </div>
          
          {/* Mode-Specific Content Area */}
          <div className="border-t border-gray-500 pt-4 mt-4">
            
            {/* Stopwatch Display */}
            {state.currentMode === 'STOPWATCH' && (
              <div className="stopwatch-mode">
                <div className="text-center mb-2">
                  <div 
                    className="text-xs mode-indicator mb-1"
                    style={{ color: 'var(--watch-text)' }}
                  >
                    STOPWATCH
                  </div>
                  <div 
                    className="lcd-digit text-2xl font-bold"
                    style={{ color: 'var(--watch-text)' }}
                  >
                    {formatStopwatch(state.stopwatchTime)}
                  </div>
                </div>
                <div 
                  className="flex justify-center gap-4 text-xs mode-indicator"
                  style={{ color: 'var(--watch-text)' }}
                >
                  <span>ST/SP-START/STOP</span>
                  <span>RESET</span>
                </div>
              </div>
            )}
            
            {/* Alarm Display */}
            {state.currentMode === 'ALARM' && (
              <div className="alarm-mode">
                <div className="text-center mb-2">
                  <div 
                    className="text-xs mode-indicator mb-1"
                    style={{ color: 'var(--watch-text)' }}
                  >
                    ALARM
                  </div>
                  <div 
                    className="lcd-digit text-2xl font-bold"
                    style={{ color: 'var(--watch-text)' }}
                  >
                    {state.alarmTime}
                  </div>
                </div>
                <div 
                  className="flex justify-center gap-4 text-xs mode-indicator"
                  style={{ color: 'var(--watch-text)' }}
                >
                  <span>ST/SP-ADJUST</span>
                  <span>RESET-ON/OFF</span>
                </div>
              </div>
            )}
            
            {/* Time Mode */}
            {state.currentMode === 'TIME' && (
              <div className="time-mode">
                <div 
                  className="flex justify-center gap-8 text-xs mode-indicator"
                  style={{ color: 'var(--watch-text)' }}
                >
                  <span>ST/SP-12/24H</span>
                  <span>LIGHT</span>
                </div>
              </div>
            )}
            
          </div>
          
          {/* Bottom Status Bar */}
          <div 
            className="absolute bottom-2 left-4 right-4 flex justify-between items-center text-xs mode-indicator"
            style={{ color: 'var(--watch-text)' }}
          >
            <span></span>
            {state.currentMode === 'STOPWATCH' && state.stopwatchRunning && (
              <span>●</span>
            )}
          </div>
          
        </div>
        
        {/* Bottom Branding */}
        <div className="absolute bottom-2 left-0 right-0 text-center">
          <div className="text-gray-500 text-xs">WATER RESISTANT</div>
        </div>
        
      </div>
      
      {/* Watch Band Segments */}
      <div 
        className="absolute -left-8 top-8 bottom-8 w-8 rounded-l-lg"
        style={{ backgroundColor: 'var(--watch-case)' }}
      ></div>
      <div 
        className="absolute -right-8 top-8 bottom-8 w-8 rounded-r-lg"
        style={{ backgroundColor: 'var(--watch-case)' }}
      ></div>
    </div>
  );
};

export default CasioWatch;

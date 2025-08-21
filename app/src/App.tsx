import { useSessionState } from './hooks';
import { ConfigurationScreen, ActiveSessionScreen, ResultsScreen } from './screens';

function App() {
  const {
    state,
    updateConfiguration,
    startSession,
    endSession,
    addIdea,
    updateSessionTimer,
    updateIdeaTimer,
    resetToConfiguration,
  } = useSessionState();

  const renderScreen = () => {
    switch (state.screen) {
      case 'configuration':
        return (
          <ConfigurationScreen
            configuration={state.configuration}
            onConfigUpdate={updateConfiguration}
            onStartSession={startSession}
          />
        );
        
      case 'active':
        return (
          <ActiveSessionScreen
            session={state.session}
            configuration={state.configuration}
            ideas={state.ideas}
            onAddIdea={addIdea}
            onUpdateSessionTimer={updateSessionTimer}
            onUpdateIdeaTimer={updateIdeaTimer}
            onEndSession={endSession}
          />
        );
        
      case 'results':
        return (
          <ResultsScreen
            session={state.session}
            ideas={state.ideas}
            onNewSession={resetToConfiguration}
          />
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderScreen()}
    </div>
  );
}

export default App;

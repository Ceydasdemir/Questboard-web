import QuestBoardPage from './pages/QuestBoardPage';
import Landscape from './components/Landscape';

export default function App() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 py-8">
      <Landscape />
      <header className="mb-10 text-center">
        <div className="panel-wood inline-block px-6 py-5">
          <h1 className="font-pixel text-xl sm:text-3xl" style={{ textShadow: '3px 3px 0 #3b2410' }}>
            QUEST BOARD
          </h1>
          <p className="mt-3 text-sm sm:text-base">Pin your chores. Finish them to earn XP and grow your farm. 🌱</p>
        </div>
      </header>
      <QuestBoardPage />
    </div>
  );
}

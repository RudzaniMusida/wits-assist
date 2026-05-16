import { Calendar, Clock, Video, ChevronRight, FileText, Plus, BookOpen } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-witsBg text-textDark font-sans pb-10">
      {/* Header */}
      <header className="bg-witsBlue text-white p-6 rounded-b-3xl shadow-md">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Wits Assist</h1>
            <p className="text-sm opacity-80 mt-1">Academic Support Hub</p>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-lg">
            RM
          </div>
        </div>
        
        <div className="max-w-md mx-auto mt-8">
          <h2 className="text-3xl font-semibold">Welcome back, Rudzani!</h2>
          <p className="mt-2 text-white/90">What do you need help with today?</p>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 mt-6">
        {/* Primary Call to Action */}
        <button className="w-full bg-witsGold text-white font-semibold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-between hover:bg-amber-500 transition-colors mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Plus size={24} />
            </div>
            <span className="text-lg">Book a Session</span>
          </div>
          <ChevronRight size={24} />
        </button>

        {/* Upcoming Appointments */}
        <section className="mb-8">
          <h3 className="text-xl font-bold mb-4 text-witsBlue">Upcoming Appointments</h3>
          
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 text-witsBlue p-3 rounded-xl">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Writing Centre</h4>
                  <p className="text-gray-500 text-sm">Harvard Referencing Help</p>
                </div>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                Confirmed
              </span>
            </div>
            
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar size={18} className="text-witsBlue" />
                <span>Tomorrow, 14 May 2026</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Clock size={18} className="text-witsBlue" />
                <span>10:00 AM - 10:45 AM</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Video size={18} className="text-witsBlue" />
                <span>Virtual Consultation (Zoom)</span>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <button className="flex-1 border border-gray-200 text-gray-700 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button className="flex-1 bg-witsBlue text-white py-2.5 rounded-xl font-medium text-sm hover:bg-blue-800 transition-colors">
                Join Zoom
              </button>
            </div>
          </div>
        </section>

        {/* Past Sessions */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-xl font-bold text-witsBlue">Past Sessions</h3>
            <button className="text-sm text-witsGold font-semibold hover:underline">View All</button>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
               <div className="bg-gray-50 text-gray-400 p-2.5 rounded-xl">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h4 className="font-semibold">Peer Tutoring (Stats)</h4>
                  <p className="text-xs text-gray-500">28 April • with Thabo</p>
                </div>
            </div>
            <button className="text-witsBlue text-sm font-medium hover:underline">
              Notes
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
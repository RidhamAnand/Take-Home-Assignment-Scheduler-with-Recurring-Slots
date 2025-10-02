import { useState, useEffect } from 'react';
import { Schedule, CreateScheduleRequest } from './types';
import { apiService } from './api';
import { formatWeekDates } from './utils';

function App() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const weekDates = formatWeekDates(currentWeek);

  useEffect(() => {
    loadSchedules();
  }, [currentWeek]);

  const loadSchedules = async () => {
    try {
      setLoading(true);
      setError(null);
      const startDate = weekDates[0];
      const endDate = weekDates[6];
      const data = await apiService.getSchedules(startDate, endDate);
      setSchedules(data);
    } catch (error) {
      console.error('Failed to load schedules:', error);
      setError(error instanceof Error ? error.message : 'Failed to load schedules. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSchedule = async (data: CreateScheduleRequest) => {
    try {
      setError(null);
      await apiService.createSchedule(data);
      await loadSchedules();
      setShowCreateForm(false);
      setSuccess('Schedule created successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (error) {
      console.error('Failed to create schedule:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to create schedule. Please try again.';
      setError(errorMessage);
    }
  };

  const handleDeleteSchedule = async (id: number | string, isRecurring: boolean = false) => {
    // Extract original ID if it's a virtual recurring ID
    let actualId = id;
    if (typeof id === 'string' && id.startsWith('recurring-')) {
      actualId = parseInt(id.split('-')[1]);
    }
    
    const message = isRecurring 
      ? 'This is a recurring schedule. Deleting it will remove all weekly instances. Are you sure?'
      : 'Are you sure you want to delete this schedule?';
    
    if (!confirm(message)) {
      return;
    }
    
    try {
      setError(null);
      await apiService.deleteSchedule(actualId as number);
      await loadSchedules();
      setSuccess(isRecurring 
        ? 'Recurring schedule and all instances deleted successfully!' 
        : 'Schedule deleted successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (error) {
      console.error('Failed to delete schedule:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete schedule. Please try again.';
      setError(errorMessage);
    }
  };

  const getSchedulesForDate = (date: string) => {
    // Get direct schedules for this date
    const directSchedules = schedules.filter(s => s.date === date);
    
    // Get recurring schedules that match this day of week
    const dateObj = new Date(date);
    const dayOfWeek = dateObj.getDay();
    
    const recurringSchedules = schedules
      .filter(s => s.is_recurring && s.day_of_week === dayOfWeek && s.date !== date)
      .map(s => ({
        ...s,
        id: `recurring-${s.id}-${date}` as any, // Temporary ID for display
        date: date, // Update to current date
        isRecurringInstance: true // Mark as recurring instance
      }));
    
    return [...directSchedules, ...recurringSchedules];
  };

  const canAddSlotForDate = (date: string) => {
    const schedulesForDay = getSchedulesForDate(date);
    return schedulesForDay.length < 2;
  };

  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeek(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeek(newDate);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Alerts */}
        {error && (
          <div className="mb-6 p-4 bg-white border-l-4 border-red-500 rounded-r-lg shadow-md flex items-start animate-slideIn">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm text-gray-800">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="ml-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-white border-l-4 border-green-500 rounded-r-lg shadow-md flex items-start animate-slideIn">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm text-gray-800">{success}</p>
            </div>
            <button
              onClick={() => setSuccess(null)}
              className="ml-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Scheduler</h1>
              <p className="text-gray-500 mt-1">Manage your weekly appointments</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              + New Schedule
            </button>
          </div>

          
          {/* Week Navigation */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={goToPreviousWeek}
              className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="text-lg font-semibold text-gray-700">
              Week of {weekDates[0]}
            </div>
            <button
              onClick={goToNextWeek}
              className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </header>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading schedules...</span>
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-3">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => (
              <div key={day} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
                <div className="text-center mb-4">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {day}
                  </div>
                  <div className="text-2xl font-bold text-gray-800">
                    {weekDates[index].split('-')[2]}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(weekDates[index]).toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                </div>
                
                <div className="space-y-2">
                  {getSchedulesForDate(weekDates[index]).map((schedule) => (
                    <div
                      key={schedule.id}
                      className={`p-3 rounded-xl text-sm transition-all ${
                        (schedule as any).isRecurringInstance 
                          ? 'bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200' 
                          : 'bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200'
                      }`}
                    >
                      <div className="font-semibold text-gray-800 mb-1">
                        {schedule.start_time} - {schedule.end_time}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        {(schedule as any).isRecurringInstance && (
                          <div className="flex items-center text-purple-600 text-xs">
                            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                            </svg>
                            Recurring
                          </div>
                        )}
                        <button
                          onClick={() => handleDeleteSchedule(schedule.id, schedule.is_recurring || (schedule as any).isRecurringInstance)}
                          className="flex items-center text-red-500 text-xs hover:text-red-700 transition-colors ml-auto"
                        >
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {canAddSlotForDate(weekDates[index]) && (
                    <button
                      onClick={() => {
                        setSelectedDate(weekDates[index]);
                        setShowCreateForm(true);
                      }}
                      className="w-full text-blue-600 text-xs font-medium border-2 border-dashed border-blue-200 rounded-lg py-3 hover:bg-blue-50 hover:border-blue-400 transition-all"
                    >
                      + Add Slot
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {showCreateForm && (
          <CreateScheduleModal
            selectedDate={selectedDate}
            onSubmit={handleCreateSchedule}
            onClose={() => {
              setShowCreateForm(false);
              setSelectedDate('');
            }}
            existingSchedules={selectedDate ? getSchedulesForDate(selectedDate) : []}
          />
        )}
      </div>
    </div>
  );
}

interface CreateScheduleModalProps {
  selectedDate: string;
  onSubmit: (data: CreateScheduleRequest) => void;
  onClose: () => void;
  existingSchedules: Schedule[];
}

function CreateScheduleModal({ selectedDate, onSubmit, onClose, existingSchedules }: CreateScheduleModalProps) {
  const [formData, setFormData] = useState({
    date: selectedDate || new Date().toISOString().split('T')[0],
    start_time: '09:00',
    end_time: '10:00',
    is_recurring: true
  });
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    
    // Validate times
    if (formData.start_time >= formData.end_time) {
      setValidationError('End time must be after start time');
      return;
    }
    
    // Validate date
    const selectedDateObj = new Date(formData.date);
    if (isNaN(selectedDateObj.getTime())) {
      setValidationError('Please select a valid date');
      return;
    }
    
    // Check for time conflicts with existing schedules
    const hasConflict = existingSchedules.some(schedule => {
      return (
        (formData.start_time >= schedule.start_time && formData.start_time < schedule.end_time) ||
        (formData.end_time > schedule.start_time && formData.end_time <= schedule.end_time) ||
        (formData.start_time <= schedule.start_time && formData.end_time >= schedule.end_time)
      );
    });
    
    if (hasConflict) {
      setValidationError('This time slot conflicts with an existing schedule');
      return;
    }
    
    // Check maximum 2 slots per day
    if (existingSchedules.length >= 2) {
      setValidationError('Maximum 2 slots allowed per day');
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md transform transition-all animate-slideUp">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">New Schedule</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Validation Error */}
        {validationError && (
          <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
            <p className="text-red-800 text-sm font-medium">{validationError}</p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Start Time</label>
              <input
                type="time"
                value={formData.start_time}
                onChange={(e) => setFormData({...formData, start_time: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">End Time</label>
              <input
                type="time"
                value={formData.end_time}
                onChange={(e) => setFormData({...formData, end_time: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_recurring}
                onChange={(e) => setFormData({...formData, is_recurring: e.target.checked})}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div className="ml-3">
                <span className="text-sm font-semibold text-gray-800">Repeat Weekly</span>
                <p className="text-xs text-gray-600 mt-0.5">Schedule will repeat every week on this day</p>
              </div>
            </label>
          </div>
          
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Create Schedule
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
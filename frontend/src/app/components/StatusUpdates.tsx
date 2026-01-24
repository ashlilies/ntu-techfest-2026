import { Bell, CheckCircle2, AlertCircle, Info, TrendingUp } from 'lucide-react';

export interface StatusUpdate {
  id: string;
  type: 'success' | 'info' | 'warning' | 'achievement';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  applicationStatus?: 'submitted' | 'under_review' | 'interview_1' | 'interview_2' | 'final_round' | 'offer' | 'rejected';
}

interface StatusUpdatesProps {
  updates: StatusUpdate[];
  onMarkAsRead: (id: string) => void;
}

export function StatusUpdates({ updates, onMarkAsRead }: StatusUpdatesProps) {
  const getIcon = (type: StatusUpdate['type']) => {
    switch (type) {
      case 'success':
        return CheckCircle2;
      case 'info':
        return Info;
      case 'warning':
        return AlertCircle;
      case 'achievement':
        return TrendingUp;
    }
  };

  const getColors = (type: StatusUpdate['type']) => {
    switch (type) {
      case 'success':
        return 'bg-[#D1FAE5] text-[#047857] border-[#A7F3D0]';
      case 'info':
        return 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]';
      case 'warning':
        return 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]';
      case 'achievement':
        return 'bg-gradient-to-br from-[#FFF9E6] to-[#FFE4E6] text-[#C2410C] border-[#FED7AA]';
    }
  };

  const getStatusColor = (status?: StatusUpdate['applicationStatus']) => {
    if (!status) return '';
    
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-700';
      case 'under_review':
        return 'bg-yellow-100 text-yellow-700';
      case 'interview_1':
      case 'interview_2':
      case 'final_round':
        return 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white';
      case 'offer':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
    }
  };

  const unreadCount = updates.filter(u => !u.read).length;

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-gray-700" />
          <h3 className="font-semibold text-lg text-gray-900">Status Updates</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-full text-xs font-medium">
              {unreadCount} new
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        {updates.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Bell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p>No updates yet</p>
            <p className="text-sm">We'll notify you of any changes</p>
          </div>
        ) : (
          updates.map((update) => {
            const Icon = getIcon(update.type);
            const colors = getColors(update.type);
            
            return (
              <div
                key={update.id}
                className={`p-4 border rounded-lg transition-all duration-300 cursor-pointer ${
                  update.read ? 'bg-gray-50 border-gray-200' : `${colors} border`
                }`}
                onClick={() => !update.read && onMarkAsRead(update.id)}
              >
                <div className="flex gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    update.read ? 'bg-gray-200' : ''
                  }`}>
                    <Icon className={`w-5 h-5 ${update.read ? 'text-gray-400' : ''}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`font-medium ${update.read ? 'text-gray-600' : 'text-gray-900'}`}>
                        {update.title}
                      </h4>
                      {!update.read && (
                        <div className="w-2 h-2 bg-[#FF6B9D] rounded-full flex-shrink-0 ml-2 mt-1.5" />
                      )}
                    </div>
                    <p className={`text-sm mb-2 ${update.read ? 'text-gray-500' : 'text-gray-700'}`}>
                      {update.message}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{update.timestamp}</span>
                      {update.applicationStatus && (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(update.applicationStatus)}`}>
                          {update.applicationStatus.replace(/_/g, ' ').toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
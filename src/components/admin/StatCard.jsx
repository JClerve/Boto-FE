const StatCard = ({ title, value, icon: Icon, trend, color = 'white' }) => {
  return (
    <div className="bg-boto-800 border border-boto-700 p-6 rounded-sm">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-sm text-white/60 font-medium uppercase tracking-wider mb-2">
            {title}
          </div>
          <div className={`text-3xl font-bold text-${color}`}>
            {value}
          </div>
        </div>
        {Icon && (
          <div className="w-12 h-12 bg-boto-700 rounded-sm flex items-center justify-center">
            <Icon size={24} className="text-white/60" />
          </div>
        )}
      </div>
      {trend && (
        <div className={`text-sm ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month
        </div>
      )}
    </div>
  );
};

export default StatCard;

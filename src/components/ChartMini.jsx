import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import './ChartMini.css'

const ChartMini = () => {
  const data = [
    { time: '09:00', value: 44000 },
    { time: '10:00', value: 44200 },
    { time: '11:00', value: 44800 },
    { time: '12:00', value: 44400 },
    { time: '13:00', value: 45100 },
    { time: '14:00', value: 44900 },
    { time: '15:00', value: 45230 },
  ]

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-time">{label}</p>
          <p className="tooltip-value">{payload[0].value.toLocaleString('fr-FR')}€</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-mini">
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00B894" stopOpacity={0.3}/>
              <stop offset="50%" stopColor="#00B894" stopOpacity={0.1}/>
              <stop offset="100%" stopColor="#00B894" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00B894"/>
              <stop offset="50%" stopColor="#00D9A5"/>
              <stop offset="100%" stopColor="#00B894"/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#8896AB', fontWeight: 500 }}
            dy={10}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#8896AB', fontWeight: 500 }}
            domain={['dataMin - 500', 'dataMax + 500']}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
            dx={-10}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="url(#lineGradient)"
            strokeWidth={3}
            fill="url(#chartGradient)"
            dot={false}
            activeDot={{ 
              r: 6, 
              fill: '#00B894', 
              stroke: '#FFFFFF', 
              strokeWidth: 3,
              filter: 'drop-shadow(0 2px 4px rgba(0, 184, 148, 0.4))'
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ChartMini

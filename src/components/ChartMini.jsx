import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import './ChartMini.css'

const ChartMini = ({ timeframe = '1D' }) => {
  // Génération des données selon la timeframe
  const generateData = (tf) => {
    const baseValue = 44000
    
    switch(tf) {
      case '1D':
        // Données horaires pour la journée
        return [
          { time: '09:00', value: baseValue },
          { time: '10:00', value: baseValue + 200 },
          { time: '11:00', value: baseValue + 800 },
          { time: '12:00', value: baseValue + 400 },
          { time: '13:00', value: baseValue + 1100 },
          { time: '14:00', value: baseValue + 900 },
          { time: '15:00', value: baseValue + 1230 },
        ]
      case '1W':
        // Données quotidiennes pour la semaine
        return [
          { time: 'Lun', value: baseValue },
          { time: 'Mar', value: baseValue + 500 },
          { time: 'Mer', value: baseValue + 300 },
          { time: 'Jeu', value: baseValue + 800 },
          { time: 'Ven', value: baseValue + 1200 },
          { time: 'Sam', value: baseValue + 1000 },
          { time: 'Dim', value: baseValue + 1500 },
        ]
      case '1M':
        // Données hebdomadaires pour le mois
        return [
          { time: 'S1', value: baseValue },
          { time: 'S2', value: baseValue + 800 },
          { time: 'S3', value: baseValue + 1200 },
          { time: 'S4', value: baseValue + 2000 },
        ]
      case '3M':
        // Données mensuelles pour 3 mois
        return [
          { time: 'Nov', value: baseValue - 500 },
          { time: 'Déc', value: baseValue },
          { time: 'Jan', value: baseValue + 1500 },
          { time: 'Fév', value: baseValue + 2000 },
        ]
      case '1Y':
        // Données mensuelles pour l'année
        return [
          { time: 'Mar', value: baseValue - 2000 },
          { time: 'Juin', value: baseValue - 500 },
          { time: 'Sept', value: baseValue + 1000 },
          { time: 'Déc', value: baseValue + 2000 },
          { time: 'Fév', value: baseValue + 2500 },
        ]
      case '6M':
        // Données mensuelles pour 6 mois
        return [
          { time: 'Août', value: baseValue - 1000 },
          { time: 'Sept', value: baseValue - 500 },
          { time: 'Oct', value: baseValue },
          { time: 'Nov', value: baseValue + 800 },
          { time: 'Déc', value: baseValue + 1200 },
          { time: 'Jan', value: baseValue + 1800 },
        ]
      case '3Y':
        // Données annuelles pour 3 ans
        return [
          { time: '2022', value: baseValue - 3000 },
          { time: '2023', value: baseValue - 1000 },
          { time: '2024', value: baseValue + 1500 },
          { time: '2025', value: baseValue + 3000 },
        ]
      case '5Y':
        // Données annuelles pour 5 ans
        return [
          { time: '2020', value: baseValue - 5000 },
          { time: '2021', value: baseValue - 3000 },
          { time: '2022', value: baseValue - 1000 },
          { time: '2023', value: baseValue + 1000 },
          { time: '2024', value: baseValue + 3000 },
          { time: '2025', value: baseValue + 5000 },
        ]
      default:
        return [
          { time: '09:00', value: baseValue },
          { time: '10:00', value: baseValue + 200 },
          { time: '11:00', value: baseValue + 800 },
          { time: '12:00', value: baseValue + 400 },
          { time: '13:00', value: baseValue + 1100 },
          { time: '14:00', value: baseValue + 900 },
          { time: '15:00', value: baseValue + 1230 },
        ]
    }
  }

  const data = generateData(timeframe)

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
            tickFormatter={(value) => {
              if (value >= 1000) {
                return `${(value / 1000).toFixed(0)}k`
              }
              return value.toString()
            }}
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

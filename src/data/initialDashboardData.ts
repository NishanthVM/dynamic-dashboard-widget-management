import type { DashboardData } from '../types/dashboard'
import data from './dashboard.json'

// JSON imports widen `type` to string, so the union has to be asserted here.
export const initialDashboardData = data as DashboardData

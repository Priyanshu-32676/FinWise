import { apiClient } from './client'

export const insightsService = {
  async getSummary() {
    const response = await apiClient.get('/insights/summary')
    return response.data
  },
}

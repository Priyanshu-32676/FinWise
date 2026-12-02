import { apiClient } from './client'

export const budgetService = {
  async list() {
    const response = await apiClient.get('/budgets')
    if (!Array.isArray(response.data)) {
      throw new Error('The budgets API returned an unexpected response.')
    }
    return response.data
  },

  async create(budget) {
    const response = await apiClient.post('/budgets', budget)
    return response.data
  },

  async update(id, budget) {
    const response = await apiClient.put(`/budgets/${id}`, budget)
    return response.data
  },

  async remove(id) {
    await apiClient.delete(`/budgets/${id}`)
  },
}
